import './config/env.js'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import { db } from './db/database.js'
import menuRouter from './routes/menu.js'
import ordersRouter from './routes/orders.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = Number(process.env.PORT) || 5000
const frontendUrl = process.env.CORS_ORIGIN?.split(',')[0]?.trim() || 'http://localhost:5173'
const corsOrigin = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
  : '*'

app.use(cors({ origin: corsOrigin }))
app.use(express.json())

const frontendDist = path.resolve(__dirname, '..', 'frontend', 'dist')
if (process.env.NODE_ENV === 'production' && fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist))
} else {
  app.get('/', (_req, res) => {
    res.type('html').send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Bun &amp; Done API Server</title>
    <style>
      body { font-family: system-ui, -apple-system, sans-serif; background: #ffd426; color: #1b2240; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 24px; }
      .card { background: #fffdf7; border: 3px solid #1b36d6; border-radius: 24px; padding: 28px 32px; max-width: 460px; box-shadow: 0 20px 45px rgba(0,0,0,0.16); }
      h1 { margin: 0 0 8px; color: #1b36d6; font-size: 24px; }
      p { margin: 0 0 18px; line-height: 1.5; font-size: 14px; }
      .btn { display: inline-block; background: #1b36d6; color: #fff; text-decoration: none; font-weight: 700; padding: 11px 20px; border-radius: 999px; font-size: 14px; }
      ul { margin: 20px 0 0; padding-left: 18px; font-size: 13px; }
      li { margin: 6px 0; }
      a { color: #1b36d6; font-weight: 600; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>BUN &amp; DONE — Backend API</h1>
      <p>Port <strong>${PORT}</strong> runs the Express + SQLite API. Open the interactive Burger Builder frontend here:</p>
      <a class="btn" href="${frontendUrl}">Open Burger Builder (${frontendUrl}) →</a>
      <ul>
        <li><a href="/api/health">GET /api/health</a></li>
        <li><a href="/api/menu">GET /api/menu</a></li>
        <li><a href="/api/orders">GET /api/orders</a></li>
      </ul>
    </div>
  </body>
</html>`)
  })
}

app.get('/api/health', (_req, res) => {
  const row = db.prepare('SELECT COUNT(*) AS menuCount FROM menu_items').get()
  res.json({
    ok: true,
    service: 'bun-and-done-backend',
    database: 'sqlite',
    menuItems: row?.menuCount ?? 0,
    currency: process.env.CURRENCY || 'INR',
  })
})

app.use('/api/menu', menuRouter)
app.use('/api/orders', ordersRouter)

app.use((err, _req, res, _next) => {
  const status = err.statusCode || 500
  res.status(status).json({
    error: err.message || 'Internal server error',
  })
})

app.listen(PORT, () => {
  console.log(`Bun & Done backend listening on http://localhost:${PORT}`)
})
