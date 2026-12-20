import '../config/env.js'
import { db, dbPath } from './database.js'
import { getOrderStats } from '../utils/orderStore.js'

console.log(`\nSQLite Database: ${dbPath}\n`)

const menuItems = db
  .prepare(
    'SELECT id, kind, name, price, top_price, stock, low_stock_threshold AS alert_at FROM menu_items ORDER BY kind, sort_order ASC',
  )
  .all()
console.log('=== menu_items (Inventory & Pricing) ===')
console.table(menuItems)

const stats = getOrderStats()
console.log('\n=== order_stats ===')
console.table([stats])

const orders = db
  .prepare('SELECT id, order_number, status, side_name, subtotal, tax, total, currency, created_at FROM orders ORDER BY id DESC')
  .all()
console.log('\n=== orders ===')
if (orders.length === 0) {
  console.log('(No orders placed yet — checkout an order at http://localhost:5173)')
} else {
  console.table(orders)
}

const layers = db
  .prepare(`
    SELECT o.order_number, ol.position, ol.layer_type, ol.label, ol.price
    FROM order_layers ol
    JOIN orders o ON o.id = ol.order_id
    ORDER BY o.id DESC, ol.position ASC
  `)
  .all()
console.log('\n=== order_layers ===')
if (layers.length === 0) {
  console.log('(No order layers yet)')
} else {
  console.table(layers)
}
