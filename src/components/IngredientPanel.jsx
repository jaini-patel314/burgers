import React from 'react'
import { motion } from 'framer-motion'
import { INGREDIENTS } from '../data/menuData'
import { TrayContentSvg } from './FoodArt'

export function IngredientPanel({
  onAddIngredient,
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
          Tap to stack
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {INGREDIENTS.map((item) => {
          const isBun = item.id === 'bun'
          const bunLabel = !hasBottomBun
            ? 'Bottom Bun'
            : !hasTopBun
              ? 'Top Bun'
              : 'Extra Bun'
          const displayPrice =
            isBun && hasBottomBun && !hasTopBun ? item.topPrice : item.price
          const count =
            item.id === 'bun'
              ? (layerCounts['bottom-bun'] || 0) + (layerCounts['top-bun'] || 0)
              : layerCounts[item.id] || 0

          const shouldPulse = isBun && !hasBottomBun

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onAddIngredient(item.id)}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className={`group relative rounded-2xl p-2 text-left transition-all cursor-pointer border-2 shadow-[0_8px_18px_rgba(32,18,6,0.16)] backdrop-blur-md ${shouldPulse
                ? 'bg-white/85 border-[#1B36D6] ring-4 ring-[#1B36D6]/20'
                : 'bg-white/65 hover:bg-white/85 border-white/80 hover:border-[#FFD426]'
                }`}
            >
              {count > 0 && (
                <span className="absolute -top-2 -right-2 z-10 min-w-5 h-5 px-1.5 rounded-full bg-[#1B36D6] text-white text-[11px] font-extrabold flex items-center justify-center shadow">
                  {count}
                </span>
              )}

              <div className="relative h-14 w-full rounded-xl bg-gradient-to-b from-[#FAF6EE] to-[#EDE3D2] border border-[#DFD2BC] shadow-inner overflow-hidden flex items-center justify-center">
                <TrayContentSvg id={item.id} />
              </div>

              <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5">
                <span className="text-[11px] font-extrabold text-[#1B2240] truncate">
                  {isBun ? bunLabel : item.shortName}
                </span>
                <span className="text-[11px] font-bold text-[#1B36D6] shrink-0">
                  +${displayPrice.toFixed(2)}
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}

