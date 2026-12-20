import React from 'react'
import { motion } from 'framer-motion'
import { INGREDIENTS as DEFAULT_INGREDIENTS, formatINR } from '../data/menuData'
import { TrayContentSvg } from './FoodArt'

export function IngredientPanel({
  ingredients = DEFAULT_INGREDIENTS,
  onAddIngredient,
  onStartDrag,
  hasBottomBun,
  hasTopBun,
  layerCounts,
}) {
  return (
    <motion.div
      initial={{ x: -24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="w-full max-w-[300px] lg:max-w-[315px] flex flex-col"
    >
      <div className="mb-2.5 flex items-baseline justify-between px-1">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1B36D6] tracking-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]">
          Make it yours.
        </h2>
        <span className="text-[11px] font-bold text-[#1B2240]/65 bg-white/55 px-2 py-0.5 rounded-full">
          Drag or tap
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 max-h-[395px] sm:max-h-[420px] overflow-y-auto thin-scroll pt-2.5 pr-2 pl-0.5 pb-1">
        {ingredients.map((item, idx) => {
          const isBun = item.id === 'bun'
          const isVegPatty = item.category === 'veg-protein'
          const tilt = idx % 2 === 0 ? -1.8 : 1.8
          const bottomCount = layerCounts['bottom-bun'] || 0
          const topCount = layerCounts['top-bun'] || 0
          const bunHalves = bottomCount + topCount
          const isCompletingBun = isBun && bottomCount > 0 && topCount < bottomCount
          const bunLabel = !hasBottomBun
            ? 'Bottom Bun'
            : !hasTopBun
            ? 'Top Bun'
            : 'Extra Bun'
          const displayPrice = isCompletingBun ? (item.topPrice ?? 0) : item.price
          const count = isBun
            ? Math.ceil(bunHalves / 2)
            : layerCounts[item.id] || 0

          const totalStock = item.stock ?? 25
          const remaining = Math.max(0, totalStock - count)
          const isOut = remaining <= 0 && !(isCompletingBun && count <= totalStock)
          const isLow = !isOut && remaining <= (item.lowStockThreshold ?? 5)
          const shouldPulse = isBun && !hasBottomBun && !isOut

          return (
            <motion.button
              key={item.id}
              type="button"
              disabled={isOut}
              onPointerDown={(e) => {
                if (isOut) return
                if (e.button !== 0 && e.pointerType === 'mouse') return
                onStartDrag?.(e, {
                  kind: 'ingredient',
                  id: item.id,
                  label: isBun ? bunLabel : item.shortName,
                })
              }}
              onClick={() => !isOut && onAddIngredient(item.id)}
              whileHover={isOut ? {} : { y: -4, scale: 1.03, rotate: tilt }}
              whileTap={isOut ? {} : { scale: 0.94 }}
              className={`group relative rounded-2xl p-2 text-left transition-all touch-none border-2 shadow-[0_8px_18px_rgba(32,18,6,0.16)] backdrop-blur-md ${
                isOut
                  ? 'bg-white/40 border-white/40 opacity-55 cursor-not-allowed'
                  : shouldPulse
                  ? 'bg-white/85 border-[#1B36D6] ring-4 ring-[#1B36D6]/20 cursor-grab active:cursor-grabbing'
                  : 'bg-white/75 hover:bg-white/95 border-white/85 hover:border-[#FFD426] cursor-grab active:cursor-grabbing'
              }`}
            >
              {count > 0 && (
                <span className="absolute -top-2 -right-2 z-10 min-w-5 h-5 px-1.5 rounded-full bg-[#1B36D6] text-white text-[11px] font-extrabold flex items-center justify-center shadow">
                  {count}
                </span>
              )}

              {isOut ? (
                <span className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded-full bg-[#E03126] text-white text-[9px] font-extrabold uppercase">
                  Out
                </span>
              ) : isLow ? (
                <span className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded-full bg-[#FFB81C] text-[#1B2240] text-[9px] font-extrabold">
                  {remaining} left
                </span>
              ) : null}

              <div
                className="relative h-16 w-full rounded-xl border border-[#DFD2BC] shadow-inner overflow-hidden flex items-center justify-center p-0.5 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 45%, #FFFDF8 32%, ${item.accent || '#E8D5B7'}28 100%)`,
                }}
              >
                <div className={`w-full h-full flex items-center justify-center transition-transform duration-200 ${isOut ? '' : 'group-hover:scale-110 group-hover:-rotate-2'}`}>
                  <TrayContentSvg id={item.id} />
                </div>
                {isVegPatty && (
                  <span
                    title="Vegetarian"
                    className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-[3px] border border-[#248A3D] bg-white/95 flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#248A3D]" />
                  </span>
                )}
              </div>

              <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5 pointer-events-none">
                <span className="text-[11px] font-extrabold text-[#1B2240] truncate">
                  {isBun ? bunLabel : item.shortName}
                </span>
                <span className="text-[11px] font-bold text-[#1B36D6] shrink-0">
                  {displayPrice === 0 ? 'Incl.' : `+${formatINR(displayPrice)}`}
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
