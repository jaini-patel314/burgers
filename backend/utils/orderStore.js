import { db } from '../db/database.js'
import { TAX_RATE } from '../data/menu.js'

const VALID_STATUSES = new Set(['fired', 'preparing', 'ready', 'completed'])

function mapOrderRow(orderRow) {
  if (!orderRow) return null
  const layerRows = db
    .prepare(
      'SELECT layer_type, label, price, calories FROM order_layers WHERE order_id = ? ORDER BY position ASC',
    )
    .all(orderRow.id)

  return {
    orderNumber: orderRow.order_number,
    status: orderRow.status,
    layers: layerRows.map((l) => ({
      type: l.layer_type,
      label: l.label,
      price: l.price,
      calories: l.calories,
    })),
    side: orderRow.side_id
      ? {
          id: orderRow.side_id,
          name: orderRow.side_name,
          price: orderRow.side_price,
        }
      : null,
    subtotal: orderRow.subtotal,
    tax: orderRow.tax,
    total: orderRow.total,
    totalCalories: orderRow.total_calories,
    currency: orderRow.currency,
    createdAt: orderRow.created_at,
  }
}

export function getOrderStats() {
  const agg = db
    .prepare(`
      SELECT
        COUNT(*) AS totalOrders,
        COALESCE(SUM(CASE WHEN status IN ('fired', 'preparing', 'ready') THEN 1 ELSE 0 END), 0) AS activeOrders,
        COALESCE(SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END), 0) AS completedOrders,
        COALESCE(SUM(total), 0) AS totalRevenue,
        COALESCE(SUM(CASE WHEN status = 'fired' THEN 1 ELSE 0 END), 0) AS firedCount,
        COALESCE(SUM(CASE WHEN status = 'preparing' THEN 1 ELSE 0 END), 0) AS preparingCount,
        COALESCE(SUM(CASE WHEN status = 'ready' THEN 1 ELSE 0 END), 0) AS readyCount
      FROM orders
    `)
    .get()

  return {
    totalOrders: agg.totalOrders,
    activeOrders: agg.activeOrders,
    completedOrders: agg.completedOrders,
    totalRevenue: Number((agg.totalRevenue || 0).toFixed(2)),
    byStatus: {
      fired: agg.firedCount,
      preparing: agg.preparingCount,
      ready: agg.readyCount,
      completed: agg.completedOrders,
    },
  }
}

export function listOrders() {
  const rows = db.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 100').all()
  return rows.map(mapOrderRow)
}

export function findOrderByNumber(orderNumber) {
  const row = db
    .prepare('SELECT * FROM orders WHERE order_number = ?')
    .get(String(orderNumber))
  return mapOrderRow(row)
}

export function updateOrderStatus(orderNumber, status) {
  if (!VALID_STATUSES.has(status)) {
    const error = new Error(`Invalid status: ${String(status)}`)
    error.statusCode = 400
    throw error
  }

  const result = db
    .prepare('UPDATE orders SET status = ? WHERE order_number = ?')
    .run(status, String(orderNumber))

  if (result.changes === 0) {
    return null
  }

  return findOrderByNumber(orderNumber)
}

function countWholeBuns(bunHalves) {
  return Math.ceil(bunHalves / 2)
}

/**
 * Validates requested layers/side and available stock against SQLite menu_items,
 * deducts stock atomically, and inserts into orders + order_layers.
 */
export function createOrder({ layers = [], sideId = null }) {
  if (!Array.isArray(layers)) {
    const error = new Error('layers must be an array')
    error.statusCode = 400
    throw error
  }

  if (layers.length === 0 && !sideId) {
    const error = new Error('Order must contain at least one burger layer or side')
    error.statusCode = 400
    throw error
  }

  const menuRows = db.prepare('SELECT * FROM menu_items').all()
  const menuById = new Map(menuRows.map((row) => [row.id, row]))

  let bottomBunCount = 0
  let pairedTopCount = 0

  const normalizedLayers = layers.map((layer) => {
    const type = typeof layer === 'string' ? layer : layer?.type

    if (type === 'bottom-bun' || type === 'top-bun') {
      const bun = menuById.get('bun')
      if (!bun) throw new Error('Menu bun item missing in database')

      if (type === 'bottom-bun') {
        bottomBunCount += 1
        return {
          type,
          menuId: 'bun',
          label: 'Bottom Bun',
          price: bun.price,
          calories: bun.calories,
        }
      }

      const isPairedTop = pairedTopCount < bottomBunCount
      if (isPairedTop) {
        pairedTopCount += 1
        return {
          type,
          menuId: 'bun',
          label: 'Top Sesame Bun',
          price: bun.top_price ?? 0,
          calories: 0,
        }
      }

      return {
        type,
        menuId: 'bun',
        label: 'Extra Bun',
        price: bun.price,
        calories: bun.calories,
      }
    }

    const menuItem = menuById.get(type)
    if (menuItem && (menuItem.kind === 'ingredient' || menuItem.kind === 'sauce') && menuItem.id !== 'bun') {
      return {
        type: menuItem.id,
        menuId: menuItem.id,
        label: menuItem.short_name || menuItem.name,
        price: menuItem.price,
        calories: menuItem.calories,
      }
    }

    const error = new Error(`Unknown layer type: ${String(type)}`)
    error.statusCode = 400
    throw error
  })

  let resolvedSide = null
  if (sideId !== null && sideId !== undefined) {
    const side = menuById.get(sideId)
    if (!side || side.kind !== 'side') {
      const error = new Error(`Unknown side id: ${String(sideId)}`)
      error.statusCode = 400
      throw error
    }
    resolvedSide = {
      id: side.id,
      name: side.name,
      price: side.price,
      calories: side.calories,
    }
  }

  // Tally requested quantities per menu_item id (top + bottom bun count as 1 bun)
  const requestedCounts = new Map()
  let bunHalves = 0
  for (const layer of normalizedLayers) {
    if (layer.menuId === 'bun') {
      bunHalves += 1
    } else {
      requestedCounts.set(layer.menuId, (requestedCounts.get(layer.menuId) || 0) + 1)
    }
  }
  if (bunHalves > 0) {
    requestedCounts.set('bun', countWholeBuns(bunHalves))
  }
  if (resolvedSide) {
    requestedCounts.set(resolvedSide.id, (requestedCounts.get(resolvedSide.id) || 0) + 1)
  }

  const configuredTax = Number(process.env.TAX_RATE)
  const effectiveTaxRate = Number.isFinite(configuredTax) ? configuredTax : TAX_RATE
  const currency = process.env.CURRENCY || 'INR'

  const burgerSum = normalizedLayers.reduce((sum, l) => sum + l.price, 0)
  const sideSum = resolvedSide ? resolvedSide.price : 0
  const subtotal = Number((burgerSum + sideSum).toFixed(2))
  const tax = Number((subtotal * effectiveTaxRate).toFixed(2))
  const total = Number((subtotal + tax).toFixed(2))
  const totalCalories =
    normalizedLayers.reduce((sum, l) => sum + l.calories, 0) +
    (resolvedSide ? resolvedSide.calories : 0)

  const createdAt = new Date().toISOString()

  db.exec('BEGIN IMMEDIATE')
  try {
    // Re-check & deduct stock inside transaction so concurrent orders cannot oversell
    const checkStockStmt = db.prepare('SELECT name, stock FROM menu_items WHERE id = ?')
    const deductStockStmt = db.prepare(
      'UPDATE menu_items SET stock = stock - ? WHERE id = ? AND stock >= ?',
    )

    for (const [menuId, qty] of requestedCounts.entries()) {
      const current = checkStockStmt.get(menuId)
      if (!current || current.stock < qty) {
        const available = current ? current.stock : 0
        const err = new Error(
          `Insufficient stock for ${current?.name || menuId} (requested ${qty}, only ${available} left)`,
        )
        err.statusCode = 409
        throw err
      }
      const res = deductStockStmt.run(qty, menuId, qty)
      if (res.changes === 0) {
        const err = new Error(`Could not reserve stock for ${current.name}`)
        err.statusCode = 409
        throw err
      }
    }

    const maxRow = db
      .prepare('SELECT MAX(CAST(order_number AS INTEGER)) AS max_num FROM orders')
      .get()
    const nextSequence = maxRow?.max_num ? maxRow.max_num + 1 : 42
    const orderNumber = String(nextSequence).padStart(3, '0')

    const insertOrder = db.prepare(`
      INSERT INTO orders (
        order_number, status, side_id, side_name, side_price,
        subtotal, tax, total, total_calories, currency, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)

    const orderResult = insertOrder.run(
      orderNumber,
      'fired',
      resolvedSide ? resolvedSide.id : null,
      resolvedSide ? resolvedSide.name : null,
      resolvedSide ? resolvedSide.price : 0,
      subtotal,
      tax,
      total,
      totalCalories,
      currency,
      createdAt,
    )

    const orderId = orderResult.lastInsertRowid
    const insertLayer = db.prepare(`
      INSERT INTO order_layers (order_id, position, layer_type, label, price, calories)
      VALUES (?, ?, ?, ?, ?, ?)
    `)

    normalizedLayers.forEach((layer, position) => {
      insertLayer.run(orderId, position, layer.type, layer.label, layer.price, layer.calories)
    })

    db.exec('COMMIT')
    return findOrderByNumber(orderNumber)
  } catch (err) {
    db.exec('ROLLBACK')
    throw err
  }
}

export function deleteOrder(orderNumber, { restock = true } = {}) {
  db.exec('BEGIN IMMEDIATE')
  try {
    const orderRow = db
      .prepare('SELECT * FROM orders WHERE order_number = ?')
      .get(String(orderNumber))
    if (!orderRow) {
      db.exec('ROLLBACK')
      return null
    }

    let didRestock = false
    if (restock && orderRow.status !== 'completed') {
      const layerRows = db
        .prepare('SELECT layer_type FROM order_layers WHERE order_id = ?')
        .all(orderRow.id)
      const restoreStmt = db.prepare('UPDATE menu_items SET stock = stock + ? WHERE id = ?')

      let bunHalves = 0
      for (const layer of layerRows) {
        if (layer.layer_type === 'bottom-bun' || layer.layer_type === 'top-bun') {
          bunHalves += 1
        } else {
          restoreStmt.run(1, layer.layer_type)
        }
      }
      if (bunHalves > 0) {
        restoreStmt.run(countWholeBuns(bunHalves), 'bun')
      }
      if (orderRow.side_id) {
        restoreStmt.run(1, orderRow.side_id)
      }
      didRestock = true
    }

    db.prepare('DELETE FROM orders WHERE id = ?').run(orderRow.id)
    db.exec('COMMIT')
    return { deleted: true, restocked: didRestock }
  } catch (err) {
    db.exec('ROLLBACK')
    throw err
  }
}

export function clearCompletedOrders() {
  const result = db.prepare("DELETE FROM orders WHERE status = 'completed'").run()
  return { deletedCount: result.changes }
}
