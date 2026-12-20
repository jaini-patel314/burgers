import React from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { SIDES } from '../data/menuData'
import { SideCupSvg } from './FoodArt'

export function SidePanel({ selectedSide, onSelectSide }) {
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
        {SIDES.map((side) => {
          const isSelected = selectedSide?.id === side.id
          return (
            <motion.button
              key={side.id}
              type="button"
              onClick={() => onSelectSide(isSelected ? null : side)}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className={`relative flex flex-col lg:flex-row items-center gap-2 lg:gap-3 rounded-2xl p-2 lg:px-3 lg:py-2 transition-all cursor-pointer border-2 backdrop-blur-md shadow-[0_8px_18px_rgba(32,18,6,0.16)] ${isSelected
                ? 'bg-[#FFFDF5] border-[#1B36D6] ring-4 ring-[#1B36D6]/20'
                : 'bg-white/65 hover:bg-white/85 border-white/80 hover:border-[#FFD426]'
                }`}
            >
              {isSelected && (
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#1B36D6] text-white flex items-center justify-center shadow">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}

              <SideCupSvg id={side.id} className="w-16 h-16 lg:w-16 lg:h-16 shrink-0" />

              <div className="text-center lg:text-left min-w-0 flex-1">
                <div className="text-xs font-extrabold text-[#1B2240] leading-tight truncate">
                  {side.name}
                </div>
                <div className="hidden lg:block text-[10px] font-medium text-[#1B2240]/60 truncate">
                  {side.tagline}
                </div>
                <div className="mt-0.5 text-[11px] font-extrabold text-[#1B36D6]">
                  +${side.price.toFixed(2)}
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}

