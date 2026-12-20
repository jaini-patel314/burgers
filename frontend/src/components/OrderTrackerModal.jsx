import React, { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  X,
  RefreshCw,
  Search,
  Flame,
  ChefHat,
  BellRing,
  CheckCircle2,
  ArrowRight,
  ClipboardList,
  Package,
  Trash2,
  Plus,
  Minus,
  RotateCcw,
} from 'lucide-react'
import { formatINR } from '../data/menuData'

const STATUS_STEPS = [
  { key: 'fired', label: 'Fired', icon: Flame, next: 'preparing', nextLabel: 'Start Preparing' },
  { key: 'preparing', label: 'Preparing', icon: ChefHat, next: 'ready', nextLabel: 'Mark Ready' },
  { key: 'ready', label: 'Ready', icon: BellRing, next: 'completed', nextLabel: 'Complete Order' },
  { key: 'completed', label: 'Completed', icon: CheckCircle2, next: null, nextLabel: null },
]

export function OrderTrackerModal({
  apiBase = '/api',
  menu,
  initialSearch = '',
  initialTab = 'orders',
  onInventoryChange,
  onStatsChange,
  onClose,
}) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [orders, setOrders] = useState([])
  const [stats, setStats] = useState({
    totalOrders: 0,
    activeOrders: 0,
    completedOrders: 0,
    totalRevenue: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [busyKey, setBusyKey] = useState(null)

  const fetchOrders = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setLoading(true)
      setError('')
      try {
        const res = await fetch(`${apiBase}/orders`)
        if (!res.ok) throw new Error('Failed to load orders')
        const data = await res.json()
        setOrders(Array.isArray(data.orders) ? data.orders : [])
        if (data.stats) {
          setStats(data.stats)
          onStatsChange?.(data.stats)
        }
      } catch (err) {
        setError(err.message || 'Could not reach backend server')
      } finally {
        if (!silent) setLoading(false)
      }
    },
    [apiBase, onStatsChange],
  )

  useEffect(() => {
    fetchOrders()
    const interval = setInterval(() => {
      fetchOrders({ silent: true })
    }, 5000)
    return () => clearInterval(interval)
  }, [fetchOrders])

  const handleAdvanceStatus = async (orderNumber, nextStatus) => {
    setBusyKey(`status-${orderNumber}`)
    setError('')
    try {
      const res = await fetch(`${apiBase}/orders/${orderNumber}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Could not update order status')
      }
      const data = await res.json()
      setOrders((prev) =>
        prev.map((o) => (o.orderNumber === data.order.orderNumber ? data.order : o)),
      )
      if (data.stats) {
        setStats(data.stats)
        onStatsChange?.(data.stats)
      }
    } catch (err) {
      setError(err.message || 'Failed to update status')
    } finally {
      setBusyKey(null)
    }
  }

  const handleDeleteOrder = async (orderNumber, isCompleted) => {
    setBusyKey(`delete-${orderNumber}`)
    setError('')
    try {
      const res = await fetch(
        `${apiBase}/orders/${orderNumber}?restock=${isCompleted ? 'false' : 'true'}`,
        { method: 'DELETE' },
      )
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Could not delete order')
      }
      const data = await res.json()
      setOrders((prev) => prev.filter((o) => o.orderNumber !== orderNumber))
      if (data.stats) {
        setStats(data.stats)
        onStatsChange?.(data.stats)
      }
      if (data.restocked) {
        onInventoryChange?.()
      }
    } catch (err) {
      setError(err.message || 'Failed to remove order')
    } finally {
      setBusyKey(null)
    }
  }

  const handleClearCompleted = async () => {
    setBusyKey('clear-completed')
    setError('')
    try {
      const res = await fetch(`${apiBase}/orders?scope=completed`, { method: 'DELETE' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Could not clear completed orders')
      }
      const data = await res.json()
      setOrders((prev) => prev.filter((o) => o.status !== 'completed'))
      if (data.stats) {
        setStats(data.stats)
        onStatsChange?.(data.stats)
      }
    } catch (err) {
      setError(err.message || 'Failed to clear completed orders')
    } finally {
      setBusyKey(null)
    }
  }

  const handleStockChange = async (id, payload) => {
    setBusyKey(`stock-${id}`)
    setError('')
    try {
      const res = await fetch(`${apiBase}/menu/${id}/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Could not update stock')
      }
      await onInventoryChange?.()
    } catch (err) {
      setError(err.message || 'Failed to update stock')
    } finally {
      setBusyKey(null)
    }
  }

  const handleRestockAll = async () => {
    setBusyKey('restock-all')
    setError('')
    try {
      const res = await fetch(`${apiBase}/menu/restock-all`, { method: 'POST' })
      if (!res.ok) throw new Error('Could not restock items')
      await onInventoryChange?.()
    } catch (err) {
      setError(err.message || 'Failed to restock all items')
    } finally {
      setBusyKey(null)
    }
  }

  const normalizedQuery = searchQuery.trim().replace(/^#/, '').toLowerCase()
  const filteredOrders = normalizedQuery
    ? orders.filter(
        (o) =>
          o.orderNumber.toLowerCase().includes(normalizedQuery) ||
          o.status.toLowerCase().includes(normalizedQuery) ||
          (o.side?.name || '').toLowerCase().includes(normalizedQuery),
      )
    : orders

  const inventoryGroups = [
    { title: 'Burger Ingredients', items: menu?.ingredients || [] },
    { title: 'Sauces', items: menu?.sauces || [] },
    { title: 'Sides', items: menu?.sides || [] },
  ]

  const lowStockCount = [
    ...(menu?.ingredients || []),
    ...(menu?.sauces || []),
    ...(menu?.sides || []),
  ].filter((i) => (i.stock ?? 0) <= (i.lowStockThreshold ?? 5)).length

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.94, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 16 }}
        className="w-full max-w-4xl max-h-[88vh] rounded-3xl bg-[#FFFDF7] border-4 border-[#1B36D6] shadow-[0_28px_64px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden"
      >
        {/* Top Banner */}
        <div className="bg-[#FFD426] px-5 sm:px-7 py-4 border-b-2 border-[#1B36D6]/20 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1B36D6] text-[#FFD426] flex items-center justify-center shadow">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl text-[#1B36D6] leading-none">
                Kitchen &amp; Stock Manager
              </h2>
              <p className="text-xs font-bold text-[#1B2240]/70 mt-1">
                SQLite Database • {stats.totalOrders} orders stored • {lowStockCount} low/out stock alerts
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                fetchOrders()
                onInventoryChange?.()
              }}
              className="px-3 py-2 rounded-full bg-white/80 hover:bg-white text-[#1B36D6] text-xs font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer"
              title="Refresh data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-[#1B36D6] hover:bg-[#13259E] text-white flex items-center justify-center shadow cursor-pointer"
              aria-label="Close kitchen manager"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Database KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 px-5 sm:px-7 py-3 bg-[#FFF8E1] border-b border-[#E5CFA2]/70">
          <div className="rounded-xl bg-white px-3 py-2 border border-[#E5CFA2]/70">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#1B2240]/55">
              Orders in DB
            </div>
            <div className="font-mono-receipt text-lg font-bold text-[#1B36D6]">
              {stats.totalOrders}
            </div>
          </div>
          <div className="rounded-xl bg-white px-3 py-2 border border-[#E5CFA2]/70">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#1B2240]/55">
              Active Queue
            </div>
            <div className="font-mono-receipt text-lg font-bold text-[#E03126]">
              {stats.activeOrders}
            </div>
          </div>
          <div className="rounded-xl bg-white px-3 py-2 border border-[#E5CFA2]/70">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#1B2240]/55">
              Completed
            </div>
            <div className="font-mono-receipt text-lg font-bold text-[#2D7E22]">
              {stats.completedOrders}
            </div>
          </div>
          <div className="rounded-xl bg-white px-3 py-2 border border-[#E5CFA2]/70">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#1B2240]/55">
              Total Revenue
            </div>
            <div className="font-mono-receipt text-lg font-bold text-[#1B36D6]">
              {formatINR(stats.totalRevenue, { alwaysDecimals: true })}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-5 sm:px-7 pt-3 bg-[#FAF6EE] border-b border-[#E5CFA2]/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-t-xl text-xs font-extrabold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-white text-[#1B36D6] border-[#1B36D6]'
                  : 'text-[#1B2240]/60 border-transparent hover:text-[#1B36D6]'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Orders ({orders.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('stock')}
              className={`px-4 py-2 rounded-t-xl text-xs font-extrabold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'stock'
                  ? 'bg-white text-[#1B36D6] border-[#1B36D6]'
                  : 'text-[#1B2240]/60 border-transparent hover:text-[#1B36D6]'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Stock &amp; Inventory</span>
              {lowStockCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#E03126] text-white text-[10px]">
                  {lowStockCount}
                </span>
              )}
            </button>
          </div>

          {activeTab === 'orders' && stats.completedOrders > 0 && (
            <button
              type="button"
              disabled={busyKey === 'clear-completed'}
              onClick={handleClearCompleted}
              className="mb-1.5 px-3 py-1.5 rounded-full bg-[#E03126]/10 hover:bg-[#E03126]/20 text-[#E03126] text-[11px] font-extrabold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear Completed ({stats.completedOrders})</span>
            </button>
          )}

          {activeTab === 'stock' && (
            <button
              type="button"
              disabled={busyKey === 'restock-all'}
              onClick={handleRestockAll}
              className="mb-1.5 px-3.5 py-1.5 rounded-full bg-[#1B36D6] hover:bg-[#13259E] text-white text-[11px] font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{busyKey === 'restock-all' ? 'Restocking...' : 'Restock All'}</span>
            </button>
          )}
        </div>

        {/* Search bar on Orders tab */}
        {activeTab === 'orders' && (
          <div className="px-5 sm:px-7 py-2.5 bg-white border-b border-[#E5CFA2]/50 flex items-center gap-2.5">
            <Search className="w-4 h-4 text-[#1B36D6]/70 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by order # (e.g. 042), status, or side..."
              className="w-full bg-transparent text-sm font-semibold text-[#1B2240] placeholder:text-[#1B2240]/40 focus:outline-none select-text"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[#1B36D6] hover:underline cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
          </div>
        )}

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto thin-scroll p-5 sm:p-7 space-y-4">
          {error && (
            <div className="rounded-2xl bg-[#E03126]/10 border border-[#E03126]/30 px-4 py-3 text-xs font-bold text-[#E03126]">
              {error}
            </div>
          )}

          {activeTab === 'orders' ? (
            loading && orders.length === 0 ? (
              <div className="py-12 text-center text-sm font-bold text-[#1B2240]/50">
                Loading orders from SQLite...
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <div className="font-display font-bold text-xl text-[#1B36D6]">
                  {orders.length === 0 ? 'No orders in database yet' : 'No matching orders'}
                </div>
                <p className="text-xs font-semibold text-[#1B2240]/60">
                  {orders.length === 0
                    ? 'Build a burger and checkout to store your first order in SQLite.'
                    : 'Try clearing your search filter.'}
                </p>
              </div>
            ) : (
              filteredOrders.map((order) => {
                const stepIdx = STATUS_STEPS.findIndex((s) => s.key === order.status)
                const currentStep = STATUS_STEPS[stepIdx] || STATUS_STEPS[0]
                const isCompleted = order.status === 'completed'

                return (
                  <div
                    key={order.orderNumber}
                    className="rounded-2xl bg-white border-2 border-[#E5CFA2] p-4 sm:p-5 shadow-sm space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="px-3 py-1 rounded-full bg-[#1B36D6] text-white font-mono-receipt text-xs font-bold">
                          #{order.orderNumber}
                        </span>
                        <span className="text-xs font-bold text-[#1B2240]/55">
                          {new Date(order.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        <span className="text-xs font-bold text-[#1B2240]/55">
                          • {order.totalCalories} kcal
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-mono-receipt text-base font-bold text-[#1B36D6] mr-1">
                          {formatINR(order.total, { alwaysDecimals: true })}
                        </span>

                        {currentStep.next && (
                          <button
                            type="button"
                            disabled={busyKey === `status-${order.orderNumber}`}
                            onClick={() =>
                              handleAdvanceStatus(order.orderNumber, currentStep.next)
                            }
                            className="px-3.5 py-1.5 rounded-full bg-[#FFD426] hover:bg-[#FFC700] disabled:opacity-50 text-[#1B36D6] text-xs font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer transition-transform active:scale-95"
                          >
                            <span>
                              {busyKey === `status-${order.orderNumber}`
                                ? 'Updating...'
                                : currentStep.nextLabel}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={busyKey === `delete-${order.orderNumber}`}
                          onClick={() => handleDeleteOrder(order.orderNumber, isCompleted)}
                          title={
                            isCompleted
                              ? 'Delete completed order from DB'
                              : 'Cancel order & restore stock'
                          }
                          className="p-1.5 rounded-full bg-[#FAF6EE] hover:bg-[#E03126]/15 text-[#E03126] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      {STATUS_STEPS.map((step, idx) => {
                        const Icon = step.icon
                        const isDone = idx <= stepIdx
                        const isCurrent = idx === stepIdx
                        return (
                          <div
                            key={step.key}
                            className={`rounded-xl px-2 py-2 flex items-center justify-center gap-1.5 text-[11px] font-extrabold border transition-colors ${
                              isCurrent
                                ? 'bg-[#1B36D6] text-[#FFD426] border-[#1B36D6] shadow-sm'
                                : isDone
                                ? 'bg-[#FFD426]/35 text-[#1B36D6] border-[#FFD426]'
                                : 'bg-[#FAF6EE] text-[#1B2240]/40 border-[#E5CFA2]/60'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{step.label}</span>
                          </div>
                        )
                      })}
                    </div>

                    <div className="text-xs font-semibold text-[#1B2240]/75 bg-[#FAF6EE] rounded-xl px-3.5 py-2.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-extrabold text-[#1B2240]">Layers:</span>
                      {order.layers.length > 0 ? (
                        <span>{order.layers.map((l) => l.label).join(' → ')}</span>
                      ) : (
                        <span>Side only</span>
                      )}
                      {order.side && (
                        <span className="ml-auto font-extrabold text-[#E03126]">
                          + {order.side.name}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })
            )
          ) : (
            <div className="space-y-6">
              {inventoryGroups.map((group) => (
                <div key={group.title} className="space-y-2.5">
                  <h3 className="font-display font-bold text-lg text-[#1B36D6]">
                    {group.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {group.items.map((item) => {
                      const stock = item.stock ?? 0
                      const threshold = item.lowStockThreshold ?? 5
                      const isOut = stock <= 0
                      const isLow = !isOut && stock <= threshold
                      const isBusy = busyKey === `stock-${item.id}`

                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl bg-white border-2 border-[#E5CFA2] px-4 py-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-extrabold text-[#1B2240] truncate">
                                {item.name}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                  isOut
                                    ? 'bg-[#E03126]/15 text-[#E03126]'
                                    : isLow
                                    ? 'bg-[#FFB81C]/35 text-[#8A5600]'
                                    : 'bg-[#4AA83C]/15 text-[#2D7E22]'
                                }`}
                              >
                                {isOut ? 'Out of stock' : isLow ? 'Low stock' : 'In stock'}
                              </span>
                            </div>
                            <div className="text-xs font-bold text-[#1B2240]/55 mt-0.5">
                              {formatINR(item.price)} • Alert ≤ {threshold}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              disabled={isBusy || stock <= 0}
                              onClick={() => handleStockChange(item.id, { delta: -1 })}
                              className="w-7 h-7 rounded-full bg-[#FAF6EE] hover:bg-[#EFE8D8] disabled:opacity-40 text-[#1B2240] flex items-center justify-center cursor-pointer"
                              title="Decrease stock by 1"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>

                            <span className="min-w-8 text-center font-mono-receipt text-sm font-bold text-[#1B36D6]">
                              {stock}
                            </span>

                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStockChange(item.id, { delta: 1 })}
                              className="w-7 h-7 rounded-full bg-[#FAF6EE] hover:bg-[#EFE8D8] disabled:opacity-40 text-[#1B2240] flex items-center justify-center cursor-pointer"
                              title="Increase stock by 1"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStockChange(item.id, { delta: 10 })}
                              className="px-2 py-1 rounded-full bg-[#FFD426] hover:bg-[#FFC700] text-[#1B36D6] text-[11px] font-extrabold cursor-pointer"
                              title="Add 10 units"
                            >
                              +10
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
