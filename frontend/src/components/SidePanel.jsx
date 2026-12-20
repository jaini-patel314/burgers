import React from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { SIDES as DEFAULT_SIDES, formatINR } from '../data/menuData'
import { SideCupSvg } from './FoodArt'

export function SidePanel({
  sides = DEFAULT_SIDES,
  selectedSide,
  onSelectSide,
  onStartDrag,
}) {
  return (
    <motion.div
      initial={{ x: 24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.35, delay: 0.06 }}
      className="w-full max-w-[230px] lg:max-w-[250px] flex flex-col items-center lg:items-end"
    >
      <div className="mb-2.5 w-full flex items-baseline justify-between px-1">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1B36D6] tracking-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]">
          Better together.
        </h2>
      </div>

      <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 w-full">
        {sides.map((side, idx) => {
          const isSelected = selectedSide?.id === side.id
          const remaining = Math.max(0, (side.stock ?? 20) - (isSelected ? 1 : 0))
          const isOut = !isSelected && (side.stock ?? 20) <= 0
          const isLow = !isOut && remaining <= (side.lowStockThreshold ?? 5)
          const tilt = idx % 2 === 0 ? -1.5 : 1.5

          return (
            <motion.button
              key={side.id}
              type="button"
              disabled={isOut}
              onPointerDown={(e) => {
                if (isOut) return
                if (e.button !== 0 && e.pointerType === 'mouse') return
                onStartDrag?.(e, {
                  kind: 'side',
                  id: side.id,
                  label: side.name,
                })
              }}
              onClick={() => !isOut && onSelectSide(isSelected ? null : side)}
              whileHover={isOut ? {} : { y: -4, scale: 1.03, rotate: tilt }}
              whileTap={isOut ? {} : { scale: 0.95 }}
              className={`group relative flex flex-col lg:flex-row items-center gap-2 lg:gap-3 rounded-2xl p-2 lg:px-3 lg:py-2 transition-all touch-none border-2 backdrop-blur-md shadow-[0_8px_18px_rgba(32,18,6,0.16)] ${
                isOut
                  ? 'bg-white/40 border-white/40 opacity-55 cursor-not-allowed'
                  : isSelected
                  ? 'bg-[#FFFDF5] border-[#1B36D6] ring-4 ring-[#1B36D6]/20 cursor-grab active:cursor-grabbing'
                  : 'bg-white/65 hover:bg-white/85 border-white/80 hover:border-[#FFD426] cursor-grab active:cursor-grabbing'
              }`}
            >
              {isSelected && (
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#1B36D6] text-white flex items-center justify-center shadow pointer-events-none">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}

              {isOut ? (
                <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-[#E03126] text-white text-[9px] font-extrabold uppercase pointer-events-none">
                  Out
                </span>
              ) : isLow ? (
                <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-[#FFB81C] text-[#1B2240] text-[9px] font-extrabold pointer-events-none">
                  {remaining} left
                </span>
              ) : null}

              <div className={`pointer-events-none shrink-0 transition-transform duration-200 ${isOut ? '' : 'group-hover:scale-110 group-hover:-rotate-3'}`}>
                <SideCupSvg id={side.id} className="w-[70px] h-[70px] lg:w-[74px] lg:h-[74px]" />
              </div>

              <div className="text-center lg:text-left min-w-0 flex-1 pointer-events-none">
                <div className="text-xs font-extrabold text-[#1B2240] leading-tight truncate">
                  {side.name}
                </div>
                <div className="hidden lg:block text-[10px] font-medium text-[#1B2240]/60 truncate">
                  {side.tagline}
                </div>
                <div className="mt-0.5 text-[11px] font-extrabold text-[#1B36D6]">
                  +{formatINR(side.price)}
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
