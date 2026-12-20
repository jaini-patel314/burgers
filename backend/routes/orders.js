import { Router } from 'express'
import {
  clearCompletedOrders,
  createOrder,
  deleteOrder,
  findOrderByNumber,
  getOrderStats,
  listOrders,
  updateOrderStatus,
} from '../utils/orderStore.js'

const router = Router()

router.get('/', (_req, res, next) => {
  try {
    const orders = listOrders()
    const stats = getOrderStats()
    res.json({ orders, stats })
  } catch (err) {
    next(err)
  }
})

router.get('/:orderNumber', (req, res, next) => {
  try {
    const order = findOrderByNumber(req.params.orderNumber)
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    return res.json({ order })
  } catch (err) {
    return next(err)
  }
})

router.post('/', (req, res, next) => {
  try {
    const { layers, sideId } = req.body || {}
    const order = createOrder({ layers, sideId })
    const stats = getOrderStats()
    res.status(201).json({ order, stats })
  } catch (err) {
    next(err)
  }
})

router.patch('/:orderNumber/status', (req, res, next) => {
  try {
    const { status } = req.body || {}
    const order = updateOrderStatus(req.params.orderNumber, status)
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    const stats = getOrderStats()
    return res.json({ order, stats })
  } catch (err) {
    return next(err)
  }
})

router.delete('/', (req, res, next) => {
  try {
    if (req.query.scope !== 'completed') {
      return res.status(400).json({ error: 'Pass ?scope=completed to clear completed orders' })
    }
    const result = clearCompletedOrders()
    const stats = getOrderStats()
    return res.json({ ...result, stats })
  } catch (err) {
    return next(err)
  }
})

router.delete('/:orderNumber', (req, res, next) => {
  try {
    const restock = req.query.restock !== 'false'
    const result = deleteOrder(req.params.orderNumber, { restock })
    if (!result) {
      return res.status(404).json({ error: 'Order not found' })
    }
    const stats = getOrderStats()
    return res.json({ ...result, stats })
  } catch (err) {
    return next(err)
  }
})

export default router
