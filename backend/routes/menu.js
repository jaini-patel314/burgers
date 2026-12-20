import { Router } from 'express'
import { TAX_RATE } from '../data/menu.js'
import {
  getMenuFromDb,
  restockAllMenuItems,
  updateMenuItemStock,
} from '../db/database.js'

const router = Router()

router.get('/', (_req, res) => {
  const configuredTax = Number(process.env.TAX_RATE)
  const menu = getMenuFromDb()

  res.json({
    ...menu,
    taxRate: Number.isFinite(configuredTax) ? configuredTax : TAX_RATE,
    currency: process.env.CURRENCY || 'INR',
  })
})

router.patch('/:id/stock', (req, res, next) => {
  try {
    const { stock, delta } = req.body || {}
    const item = updateMenuItemStock(req.params.id, { stock, delta })
    res.json({ item })
  } catch (err) {
    next(err)
  }
})

router.post('/restock-all', (_req, res, next) => {
  try {
    const menu = restockAllMenuItems()
    res.json(menu)
  } catch (err) {
    next(err)
  }
})

export default router
