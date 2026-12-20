import React, { useState, useRef, useMemo, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, Undo2, Receipt, Sparkles, ArrowRight, ClipboardList } from 'lucide-react'
import { BunAndDoneWordmark } from './components/BrandLogo'
import { BurgerBox } from './components/BurgerBox'
import { IngredientPanel } from './components/IngredientPanel'
import { SauceRack } from './components/SauceRack'
import { SidePanel } from './components/SidePanel'
import { ThermalReceipt, OrderConfirmationModal } from './components/ThermalReceipt'
import { OrderTrackerModal } from './components/OrderTrackerModal'
import { BurgerLayerSvg, SauceBottleSvg, SideCupSvg, GlovedHandSvg } from './components/FoodArt'
import {
  INGREDIENTS as DEFAULT_INGREDIENTS,
  SAUCES as DEFAULT_SAUCES,
  SIDES as DEFAULT_SIDES,
  TAX_RATE as DEFAULT_TAX_RATE,
  formatINR,
} from './data/menuData'

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api'

function isPointInRect(x, y, rect, pad = 26) {
  if (!rect) return false
  return (
    x >= rect.left - pad &&
    x <= rect.right + pad &&
    y >= rect.top - pad - 24 &&
    y <= rect.bottom + pad
  )
}

export default function App() {
  const [menu, setMenu] = useState({
    ingredients: DEFAULT_INGREDIENTS,
    sauces: DEFAULT_SAUCES,
    sides: DEFAULT_SIDES,
    taxRate: DEFAULT_TAX_RATE,
  })
  const [isBoxOpen, setIsBoxOpen] = useState(false)
  const [layers, setLayers] = useState([])
  const [selectedSide, setSelectedSide] = useState(null)
  const [showReceipt, setShowReceipt] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState(null)
  const [orderNumber, setOrderNumber] = useState('042')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')
  const [trackerOpen, setTrackerOpen] = useState(false)
  const [trackerInitialSearch, setTrackerInitialSearch] = useState('')
  const [trackerInitialTab, setTrackerInitialTab] = useState('orders')
  const [orderStats, setOrderStats] = useState({ totalOrders: 0, activeOrders: 0 })
  const [activeSaucePour, setActiveSaucePour] = useState(null)
  const [handPulseKey, setHandPulseKey] = useState(0)

  // Hand-held pointer drag state
  const [dragState, setDragState] = useState(null)
  const [hoverDropZone, setHoverDropZone] = useState(null)

  const uidCounter = useRef(1)
  const pourTimerRef = useRef(null)
  const handTimerRef = useRef(null)
  const burgerZoneRef = useRef(null)
  const sideZoneRef = useRef(null)
  const justDraggedRef = useRef(false)
  const dragSessionRef = useRef(null)

  const fetchMenu = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/menu`)
      if (!res.ok) return
      const data = await res.json()
      if (data?.ingredients && data?.sauces && data?.sides) {
        setMenu({
          ingredients: data.ingredients,
          sauces: data.sauces,
          sides: data.sides,
          taxRate: typeof data.taxRate === 'number' ? data.taxRate : DEFAULT_TAX_RATE,
        })
      }
    } catch {
      // Keep local fallback menu when running standalone without backend
    }
  }, [])

  const fetchOrderStats = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/orders`)
      if (!res.ok) return
      const data = await res.json()
      if (data?.stats) {
        setOrderStats(data.stats)
      }
    } catch {
      // Ignore stats error when standalone
    }
  }, [])

  useEffect(() => {
    fetchMenu()
    fetchOrderStats()
  }, [fetchMenu, fetchOrderStats])

  const hasBottomBun = layers.some((l) => l.type === 'bottom-bun')
  const hasTopBun = layers.some((l) => l.type === 'top-bun')

  const triggerHandPulse = useCallback(() => {
    setHandPulseKey((k) => k + 1)
    if (handTimerRef.current) clearTimeout(handTimerRef.current)
    handTimerRef.current = setTimeout(() => {
      setHandPulseKey(0)
    }, 480)
  }, [])

  const addIngredientById = useCallback(
    (ingredientId) => {
      const item = menu.ingredients.find((i) => i.id === ingredientId)
      if (!item) return

      setLayers((prev) => {
        let layerType = item.id
        let label = item.shortName
        let price = item.price
        let calories = item.calories

        if (item.id === 'bun') {
          const bottomCount = prev.filter((l) => l.type === 'bottom-bun').length
          const topCount = prev.filter((l) => l.type === 'top-bun').length
          const nextHalves = bottomCount + topCount + 1
          if (Math.ceil(nextHalves / 2) > (item.stock ?? 25)) return prev

          if (bottomCount === 0) {
            layerType = 'bottom-bun'
            label = 'Bottom Bun'
            price = item.price
            calories = item.calories
          } else if (topCount < bottomCount) {
            layerType = 'top-bun'
            label = 'Top Sesame Bun'
            price = item.topPrice ?? 0
            calories = 0
          } else {
            layerType = 'top-bun'
            label = 'Extra Bun'
            price = item.price
            calories = item.calories
          }
        } else {
          const usedCount = prev.filter((l) => l.type === item.id).length
          if (usedCount >= (item.stock ?? 25)) return prev
        }

        return [
          ...prev,
          {
            uid: `layer-${uidCounter.current++}`,
            type: layerType,
            label,
            price,
            calories,
          },
        ]
      })

      triggerHandPulse()
    },
    [menu.ingredients, triggerHandPulse],
  )

  const addSauceById = useCallback(
    (sauceId) => {
      const sauce = menu.sauces.find((s) => s.id === sauceId)
      if (!sauce) return

      setLayers((prev) => {
        if (!prev.some((l) => l.type === 'bottom-bun')) return prev
        const usedCount = prev.filter((l) => l.type === sauce.id).length
        if (usedCount >= (sauce.stock ?? 35)) return prev
        return [
          ...prev,
          {
            uid: `layer-${uidCounter.current++}`,
            type: sauce.id,
            label: sauce.shortName,
            price: sauce.price,
            calories: sauce.calories,
          },
        ]
      })

      setActiveSaucePour(sauceId)
      if (pourTimerRef.current) clearTimeout(pourTimerRef.current)
      pourTimerRef.current = setTimeout(() => {
        setActiveSaucePour(null)
      }, 520)
    },
    [menu.sauces],
  )

  const selectSideById = useCallback(
    (sideId) => {
      const side = menu.sides.find((s) => s.id === sideId)
      if (side && (side.stock ?? 20) > 0) setSelectedSide(side)
    },
    [menu.sides],
  )

  const handleAddIngredientClick = (ingredientId) => {
    if (justDraggedRef.current) return
    addIngredientById(ingredientId)
  }

  const handleAddSauceClick = (sauceId) => {
    if (justDraggedRef.current) return
    if (!hasBottomBun) return
    addSauceById(sauceId)
  }

  const handleSelectSideClick = (side) => {
    if (justDraggedRef.current) return
    setSelectedSide(side)
  }

  const handleStartDrag = (e, payload) => {
    const session = {
      ...payload,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      active: false,
    }
    dragSessionRef.current = session
  }

  useEffect(() => {
    const getHoveredZone = (x, y, kind) => {
      if (kind === 'ingredient' || kind === 'sauce') {
        const rect = burgerZoneRef.current?.getBoundingClientRect()
        return isPointInRect(x, y, rect) ? 'burger' : null
      }
      if (kind === 'side') {
        const rect = sideZoneRef.current?.getBoundingClientRect()
        return isPointInRect(x, y, rect) ? 'side' : null
      }
      return null
    }

    const handlePointerMove = (e) => {
      const s = dragSessionRef.current
      if (!s) return

      const dist = Math.hypot(e.clientX - s.startX, e.clientY - s.startY)
      if (!s.active && dist < 7) return

      s.active = true
      s.x = e.clientX
      s.y = e.clientY

      setDragState({ ...s })
      setHoverDropZone(getHoveredZone(e.clientX, e.clientY, s.kind))
    }

    const finishDrag = (e, cancelled = false) => {
      const s = dragSessionRef.current
      if (!s) return
      dragSessionRef.current = null

      if (s.active) {
        justDraggedRef.current = true
        setTimeout(() => {
          justDraggedRef.current = false
        }, 60)

        if (!cancelled) {
          const zone = getHoveredZone(e.clientX, e.clientY, s.kind)
          if (zone === 'burger') {
            if (s.kind === 'ingredient') addIngredientById(s.id)
            if (s.kind === 'sauce') addSauceById(s.id)
          } else if (zone === 'side' && s.kind === 'side') {
            selectSideById(s.id)
          }
        }
      }

      setDragState(null)
      setHoverDropZone(null)
    }

    const handlePointerUp = (e) => finishDrag(e, false)
    const handlePointerCancel = (e) => finishDrag(e, true)

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerCancel)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerCancel)
    }
  }, [addIngredientById, addSauceById, selectSideById])

  const handleRemoveLayer = (uid) => {
    setLayers((prev) => prev.filter((l) => l.uid !== uid))
  }

  const handleUndo = () => {
    setLayers((prev) => prev.slice(0, -1))
  }

  const handleReset = () => {
    setLayers([])
    setSelectedSide(null)
    setShowReceipt(false)
    setCheckoutError('')
    setActiveSaucePour(null)
    setHandPulseKey(0)
  }

  const handleCheckout = async () => {
    if (layers.length === 0 && !selectedSide) return
    setIsSubmitting(true)
    setCheckoutError('')

    try {
      const response = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          layers: layers.map((l) => ({ type: l.type })),
          sideId: selectedSide?.id || null,
        }),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error || 'Could not place order')
      }

      const data = await response.json()
      const { order, stats } = data
      setConfirmedOrder({
        orderNumber: order.orderNumber,
        total: order.total,
        layerCount: order.layers.length,
        selectedSide: order.side,
      })
      setOrderNumber(order.orderNumber)
      if (stats) setOrderStats(stats)
      fetchMenu()
    } catch (err) {
      setCheckoutError(err.message || 'Backend unavailable — please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleStartNewOrder = () => {
    const nextNum = String(Number(orderNumber) + 1).padStart(3, '0')
    setOrderNumber(nextNum)
    setConfirmedOrder(null)
    handleReset()
    setIsBoxOpen(false)
  }

  const layerCounts = useMemo(() => {
    return layers.reduce((acc, l) => {
      acc[l.type] = (acc[l.type] || 0) + 1
      return acc
    }, {})
  }, [layers])

  const { subtotal, tax, total, totalCalories } = useMemo(() => {
    const burgerSum = layers.reduce((sum, l) => sum + l.price, 0)
    const sideSum = selectedSide ? selectedSide.price : 0
    const sub = burgerSum + sideSum
    const taxAmt = sub * menu.taxRate
    const cal =
      layers.reduce((sum, l) => sum + (l.calories || 0), 0) +
      (selectedSide ? selectedSide.calories : 0)
    return {
      subtotal: sub,
      tax: taxAmt,
      total: sub + taxAmt,
      totalCalories: cal,
    }
  }, [layers, selectedSide, menu.taxRate])

  const guideMessage = useMemo(() => {
    if (dragState?.active) {
      if (dragState.kind === 'side') return 'Drop into the right compartment!'
      if (dragState.kind === 'sauce') return 'Drop over the burger to squeeze!'
      return 'Drop into the left compartment to stack!'
    }
    if (!hasBottomBun) return 'Drag or tap your bottom bun to begin'
    if (layers.length < 2) return 'Drag patties, cheese, or squeeze a sauce'
    if (!hasTopBun) return 'Keep stacking or cap with a top bun'
    if (!selectedSide) return 'Drag a crispy side into the right slot'
    return 'Looking Bun & Done! Ready to checkout'
  }, [dragState, hasBottomBun, hasTopBun, layers.length, selectedSide])

  const draggedSauce =
    dragState?.kind === 'sauce'
      ? menu.sauces.find((s) => s.id === dragState.id)
      : null

  return (
    <div className="relative min-h-screen w-full studio-backdrop flex flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 studio-top-glow" />

      {/* Subtle whimsical floating background doodles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        <div className="absolute top-[16%] left-[5%] w-16 h-16 rounded-full bg-[#FFD426]/30 blur-[1px] whimsy-float" />
        <div className="absolute bottom-[14%] right-[6%] w-24 h-24 rounded-full bg-[#FF8DA1]/25 blur-[1px] whimsy-float-alt" />
        <div className="absolute top-[62%] left-[8%] w-14 h-14 rounded-full bg-[#7ED6FF]/30 blur-[1px] whimsy-float-alt" />
        <svg viewBox="0 0 28 28" className="absolute top-[22%] right-[12%] w-8 h-8 whimsy-float opacity-60">
          <path d="M14 2 Q16 12 26 14 Q16 16 14 26 Q12 16 2 14 Q12 12 14 2 Z" fill="#FFD426" stroke="#1B36D6" strokeWidth="1.5" />
        </svg>
        <svg viewBox="0 0 28 28" className="absolute bottom-[22%] left-[18%] w-7 h-7 whimsy-float-alt opacity-55">
          <path d="M14 2 Q16 12 26 14 Q16 16 14 26 Q12 16 2 14 Q12 12 14 2 Z" fill="#FFFFFF" stroke="#E03126" strokeWidth="1.6" />
        </svg>
        <svg viewBox="0 0 36 16" className="absolute top-[42%] right-[4%] w-10 h-5 whimsy-float opacity-45">
          <path d="M3 10 Q10 2 18 10 T33 10" fill="none" stroke="#1B36D6" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 36 16" className="absolute bottom-[8%] left-[38%] w-10 h-5 whimsy-float-alt opacity-40">
          <path d="M3 10 Q10 2 18 10 T33 10" fill="none" stroke="#E03126" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      <header className="relative z-30 w-full max-w-[1360px] mx-auto px-4 sm:px-8 pt-4 sm:pt-5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            if (isBoxOpen) {
              setShowReceipt(false)
            }
          }}
          className="flex items-center gap-3 text-left cursor-pointer focus:outline-none"
        >
          <BunAndDoneWordmark size="sm" />
          <div className="hidden sm:block border-l-2 border-[#1B36D6]/25 pl-3">
            <div className="text-[10px] font-extrabold tracking-[0.18em] text-[#1B36D6] uppercase">
              CRAFT YOUR BURGER
            </div>
            <div className="text-[10px] font-bold tracking-[0.14em] text-[#1B2240]/65 uppercase">
              BUILD THE FUN
            </div>
          </div>
        </button>

        {isBoxOpen ? (
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => {
                setTrackerInitialSearch('')
                setTrackerInitialTab('orders')
                setTrackerOpen(true)
              }}
              className="px-3 py-2 rounded-full bg-white/75 hover:bg-white text-[#1B36D6] text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              title="Manage orders & stock"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Kitchen</span>
              {orderStats.totalOrders > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#1B36D6] text-white text-[10px]">
                  {orderStats.totalOrders}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleUndo}
              disabled={layers.length === 0}
              className="px-3 py-2 rounded-full bg-white/75 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed text-[#1B2240] text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              title="Undo last layer"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Undo</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={layers.length === 0 && !selectedSide}
              className="px-3 py-2 rounded-full bg-white/75 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed text-[#1B2240] text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              title="Clear box"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={() => setShowReceipt((prev) => !prev)}
              className={`px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-2 shadow-md transition-all cursor-pointer ${showReceipt
                  ? 'bg-[#FFD426] text-[#1B36D6] ring-2 ring-[#1B36D6]'
                  : 'bg-[#1B36D6] hover:bg-[#13259E] text-white'
                }`}
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>{showReceipt ? 'Ingredients' : 'Receipt'}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-black/15 text-[11px] font-mono-receipt">
                {formatINR(total, { alwaysDecimals: true })}
              </span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setTrackerInitialSearch('')
              setTrackerInitialTab('orders')
              setTrackerOpen(true)
            }}
            className="px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-extrabold tracking-wide text-[#1B36D6] flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Kitchen &amp; Stock</span>
            {orderStats.totalOrders > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#1B36D6] text-white text-[10px]">
                {orderStats.totalOrders}
              </span>
            )}
          </button>
        )}
      </header>

      <main className="relative z-20 flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-8 pb-6 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!isBoxOpen ? (
            <motion.section
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center justify-center gap-8 py-4"
            >
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
                <motion.div
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.45 }}
                  className="lg:col-span-5 text-center lg:text-left"
                >


                  <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#1B36D6] leading-[0.98] tracking-tight drop-shadow-[0_2px_0_rgba(255,255,255,0.45)]">
                    Good things come in layers.
                  </h1>

                  <p className="mt-4 text-sm sm:text-base font-semibold text-[#1B2240]/85 max-w-md mx-auto lg:mx-0 leading-relaxed">
                    At Bun &amp; Done, every bite tells a story. Drag and drop your
                    layers by hand, squeeze your favorite sauces, and pick a crispy side.
                  </p>
                </motion.div>

                <div className="lg:col-span-7 flex items-center justify-center">
                  <BurgerBox
                    isOpen={false}
                    onOpen={() => setIsBoxOpen(true)}
                    layers={[]}
                    selectedSide={null}
                  />
                </div>
              </div>

              <motion.button
                type="button"
                onClick={() => setIsBoxOpen(true)}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-7 py-3.5 rounded-full bg-[#1B36D6] hover:bg-[#13259E] text-white font-bold text-sm sm:text-base shadow-[0_14px_28px_rgba(27,54,214,0.38)] flex items-center gap-2.5 cursor-pointer"
              >
                <span>Open the box to start</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.section>
          ) : (
            <motion.section
              key="builder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center justify-between gap-4 py-2"
            >
              <SauceRack
                sauces={menu.sauces}
                layerCounts={layerCounts}
                onAddSauce={handleAddSauceClick}
                onStartDrag={handleStartDrag}
                activeSaucePour={activeSaucePour}
                disabled={!hasBottomBun}
              />

              <div className="w-full grid grid-cols-1 lg:grid-cols-[315px_1fr_250px] items-center justify-items-center gap-6 lg:gap-4">
                <div className="order-2 lg:order-1 w-full flex justify-center lg:justify-start">
                  <AnimatePresence mode="wait">
                    {showReceipt ? (
                      <ThermalReceipt
                        key="receipt"
                        layers={layers}
                        selectedSide={selectedSide}
                        subtotal={subtotal}
                        tax={tax}
                        total={total}
                        totalCalories={totalCalories}
                        orderNumber={orderNumber}
                        isSubmitting={isSubmitting}
                        checkoutError={checkoutError}
                        onBackToBuilder={() => setShowReceipt(false)}
                        onCheckout={handleCheckout}
                      />
                    ) : (
                      <IngredientPanel
                        key="ingredients"
                        ingredients={menu.ingredients}
                        onAddIngredient={handleAddIngredientClick}
                        onStartDrag={handleStartDrag}
                        hasBottomBun={hasBottomBun}
                        hasTopBun={hasTopBun}
                        layerCounts={layerCounts}
                      />
                    )}
                  </AnimatePresence>
                </div>

                <div className="order-1 lg:order-2 flex flex-col items-center justify-center w-full">
                  <BurgerBox
                    isOpen={true}
                    layers={layers}
                    selectedSide={selectedSide}
                    activeSaucePour={activeSaucePour}
                    handPulseKey={handPulseKey}
                    onRemoveLayer={handleRemoveLayer}
                    burgerZoneRef={burgerZoneRef}
                    sideZoneRef={sideZoneRef}
                    activeDragKind={dragState?.active ? dragState.kind : null}
                    hoverDropZone={hoverDropZone}
                  />
                </div>

                <div className="order-3 w-full flex justify-center lg:justify-end">
                  <SidePanel
                    sides={menu.sides}
                    selectedSide={selectedSide}
                    onSelectSide={handleSelectSideClick}
                    onStartDrag={handleStartDrag}
                  />
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
                <div className="px-5 py-2.5 rounded-full bg-[#1B36D6] text-white text-xs sm:text-sm font-bold shadow-[0_10px_24px_rgba(27,54,214,0.35)] flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#FFD426] animate-pulse" />
                  <span>{guideMessage}</span>
                </div>

                {(layers.length > 0 || selectedSide) && (
                  <button
                    type="button"
                    onClick={() => setShowReceipt(true)}
                    className="px-5 py-2.5 rounded-full bg-[#FFD426] hover:bg-[#FFC700] text-[#1B36D6] text-xs sm:text-sm font-extrabold shadow-lg transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Review Order ({formatINR(total, { alwaysDecimals: true })})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Hand-held Floating Drag Preview */}
      {dragState?.active && (
        <div
          className="fixed z-[100] pointer-events-none select-none"
          style={{
            left: dragState.x,
            top: dragState.y,
            transform: 'translate(-50%, -55%)',
          }}
        >
          <div className="relative flex flex-col items-center">
            {dragState.kind === 'ingredient' && (
              <div className="w-36 h-16 drop-shadow-[0_16px_22px_rgba(0,0,0,0.4)]">
                <BurgerLayerSvg
                  type={
                    dragState.id === 'bun'
                      ? hasBottomBun
                        ? 'top-bun'
                        : 'bottom-bun'
                      : dragState.id
                  }
                />
              </div>
            )}

            {dragState.kind === 'sauce' && draggedSauce && (
              <div className="-rotate-[128deg] drop-shadow-[0_16px_22px_rgba(0,0,0,0.4)]">
                <SauceBottleSvg sauce={draggedSauce} className="w-14 h-28" />
              </div>
            )}

            {dragState.kind === 'side' && (
              <div className="drop-shadow-[0_16px_22px_rgba(0,0,0,0.4)]">
                <SideCupSvg id={dragState.id} className="w-24 h-24" />
              </div>
            )}

            {/* Gloved kitchen hand holding the dragged item */}
            <div className="-mt-7 ml-10 -rotate-12">
              <GlovedHandSvg className="w-14 h-14" />
            </div>

            <div
              className={`mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold shadow-md whitespace-nowrap ${hoverDropZone
                  ? 'bg-[#1B36D6] text-[#FFD426]'
                  : 'bg-white/90 text-[#1B2240]'
                }`}
            >
              {dragState.label}
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {confirmedOrder && (
          <OrderConfirmationModal
            orderNumber={confirmedOrder.orderNumber}
            total={confirmedOrder.total}
            layerCount={confirmedOrder.layerCount}
            selectedSide={confirmedOrder.selectedSide}
            onTrackOrder={() => {
              const ordNum = confirmedOrder.orderNumber
              handleStartNewOrder()
              setTrackerInitialSearch(ordNum)
              setTrackerInitialTab('orders')
              setTrackerOpen(true)
            }}
            onReset={handleStartNewOrder}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {trackerOpen && (
          <OrderTrackerModal
            apiBase={API_BASE}
            menu={menu}
            initialSearch={trackerInitialSearch}
            initialTab={trackerInitialTab}
            onInventoryChange={fetchMenu}
            onStatsChange={setOrderStats}
            onClose={() => setTrackerOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
