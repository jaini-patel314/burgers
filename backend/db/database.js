import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { DatabaseSync } from 'node:sqlite'
import { INGREDIENTS, SAUCES, SIDES } from '../data/menu.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const backendRoot = path.join(__dirname, '..')
const schemaPath = path.join(__dirname, 'schema.sql')

export const dbPath = process.env.DB_PATH
  ? path.resolve(backendRoot, process.env.DB_PATH)
  : path.join(backendRoot, 'data', 'double_good.db')

fs.mkdirSync(path.dirname(dbPath), { recursive: true })

export const db = new DatabaseSync(dbPath)
db.exec('PRAGMA foreign_keys = ON;')
db.exec('PRAGMA journal_mode = WAL;')

const schemaSql = fs.readFileSync(schemaPath, 'utf8')
db.exec(schemaSql)

// Migrate existing menu_items table cleanly if created before stock columns existed
function ensureStockColumns() {
  const columns = db.prepare('PRAGMA table_info(menu_items)').all()
  const names = new Set(columns.map((c) => c.name))
  if (!names.has('stock')) {
    db.exec('ALTER TABLE menu_items ADD COLUMN stock INTEGER NOT NULL DEFAULT 25;')
  }
  if (!names.has('low_stock_threshold')) {
    db.exec('ALTER TABLE menu_items ADD COLUMN low_stock_threshold INTEGER NOT NULL DEFAULT 5;')
  }
}

ensureStockColumns()

function seedMenuItems() {
  // Preserve existing stock counts on restart; only initialize stock on new rows
  const upsertStmt = db.prepare(`
    INSERT INTO menu_items (
      id, kind, name, short_name, tagline, price, top_price, calories,
      stock, low_stock_threshold, category, accent, meta_json, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      kind = excluded.kind,
      name = excluded.name,
      short_name = excluded.short_name,
      tagline = excluded.tagline,
      price = excluded.price,
      top_price = excluded.top_price,
      calories = excluded.calories,
      low_stock_threshold = excluded.low_stock_threshold,
      category = excluded.category,
      accent = excluded.accent,
      meta_json = excluded.meta_json,
      sort_order = excluded.sort_order
  `)

  db.exec('BEGIN')
  try {
    INGREDIENTS.forEach((item, idx) => {
      upsertStmt.run(
        item.id,
        'ingredient',
        item.name,
        item.shortName,
        null,
        item.price,
        item.topPrice ?? null,
        item.calories,
        item.stock ?? 25,
        item.lowStockThreshold ?? 5,
        item.category,
        item.accent,
        null,
        idx,
      )
    })

    SAUCES.forEach((sauce, idx) => {
      const meta = JSON.stringify({
        bottleColor: sauce.bottleColor,
        bottleDark: sauce.bottleDark,
        drizzleColor: sauce.drizzleColor,
        capColor: sauce.capColor,
        labelBg: sauce.labelBg,
        labelText: sauce.labelText,
      })
      upsertStmt.run(
        sauce.id,
        'sauce',
        sauce.name,
        sauce.shortName,
        null,
        sauce.price,
        null,
        sauce.calories,
        sauce.stock ?? 35,
        sauce.lowStockThreshold ?? 6,
        'sauce',
        sauce.bottleColor,
        meta,
        idx,
      )
    })

    SIDES.forEach((side, idx) => {
      upsertStmt.run(
        side.id,
        'side',
        side.name,
        side.name,
        side.tagline,
        side.price,
        null,
        side.calories,
        side.stock ?? 20,
        side.lowStockThreshold ?? 5,
        'side',
        null,
        null,
        idx,
      )
    })

    db.exec('COMMIT')
  } catch (err) {
    db.exec('ROLLBACK')
    throw err
  }
}

seedMenuItems()

export function getMenuFromDb() {
  const rows = db
    .prepare('SELECT * FROM menu_items ORDER BY kind, sort_order ASC')
    .all()

  const ingredients = []
  const sauces = []
  const sides = []

  for (const row of rows) {
    if (row.kind === 'ingredient') {
      const item = {
        id: row.id,
        name: row.name,
        shortName: row.short_name,
        price: row.price,
        calories: row.calories,
        stock: row.stock,
        lowStockThreshold: row.low_stock_threshold,
        category: row.category,
        accent: row.accent,
      }
      if (row.top_price !== null) item.topPrice = row.top_price
      ingredients.push(item)
    } else if (row.kind === 'sauce') {
      const meta = row.meta_json ? JSON.parse(row.meta_json) : {}
      sauces.push({
        id: row.id,
        name: row.name,
        shortName: row.short_name,
        price: row.price,
        calories: row.calories,
        stock: row.stock,
        lowStockThreshold: row.low_stock_threshold,
        ...meta,
      })
    } else if (row.kind === 'side') {
      sides.push({
        id: row.id,
        name: row.name,
        tagline: row.tagline,
        price: row.price,
        calories: row.calories,
        stock: row.stock,
        lowStockThreshold: row.low_stock_threshold,
      })
    }
  }

  return { ingredients, sauces, sides }
}

export function updateMenuItemStock(id, { stock, delta }) {
  const current = db.prepare('SELECT id, stock FROM menu_items WHERE id = ?').get(id)
  if (!current) {
    const err = new Error(`Menu item not found: ${id}`)
    err.statusCode = 404
    throw err
  }

  let nextStock = current.stock
  if (typeof stock === 'number' && Number.isFinite(stock)) {
    nextStock = Math.floor(stock)
  } else if (typeof delta === 'number' && Number.isFinite(delta)) {
    nextStock = current.stock + Math.trunc(delta)
  } else {
    const err = new Error('Provide either a numeric stock or delta value')
    err.statusCode = 400
    throw err
  }

  if (nextStock < 0) {
    const err = new Error('Stock cannot be negative')
    err.statusCode = 400
    throw err
  }

  db.prepare('UPDATE menu_items SET stock = ? WHERE id = ?').run(nextStock, id)
  return db
    .prepare('SELECT id, kind, name, stock, low_stock_threshold AS lowStockThreshold FROM menu_items WHERE id = ?')
    .get(id)
}

export function restockAllMenuItems() {
  const allDefaults = [...INGREDIENTS, ...SAUCES, ...SIDES]
  const stmt = db.prepare('UPDATE menu_items SET stock = ? WHERE id = ?')

  db.exec('BEGIN')
  try {
    for (const item of allDefaults) {
      stmt.run(item.stock ?? 25, item.id)
    }
    db.exec('COMMIT')
  } catch (err) {
    db.exec('ROLLBACK')
    throw err
  }

  return getMenuFromDb()
}
