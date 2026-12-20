import React from 'react'
import { motion } from 'framer-motion'
import { SAUCES } from '../data/menuData'
import { SauceBottleSvg } from './FoodArt'

export function SauceRack({ onAddSauce, activeSaucePour, disabled }) {
  return (
    <motion.div
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, delay: 0.08 }}
      className="flex items-end justify-center gap-3 sm:gap-5 z-20"
    >
      {SAUCES.map((sauce) => {
        const isPouring = activeSaucePour === sauce.id
        return (
          <motion.button
            key={sauce.id}
            type="button"
            disabled={disabled}
            onClick={() => onAddSauce(sauce.id)}
            whileHover={disabled ? {} : { y: -8, scale: 1.06 }}
            whileTap={disabled ? {} : { scale: 0.94, y: 2 }}
            animate={isPouring ? { y: -12, scale: 0.9, opacity: 0.35 } : { y: 0, scale: 1, opacity: 1 }}
            className={`group relative flex flex-col items-center focus:outline-none ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
              }`}
            title={
              disabled
                ? 'Start with a bottom bun first!'
                : `Squeeze ${sauce.name} (+$${sauce.price.toFixed(2)})`
            }
          >
            <SauceBottleSvg sauce={sauce} className="w-12 h-24 sm:w-14 sm:h-28" />
            <span className="mt-1 px-2 py-0.5 rounded-full bg-white/80 backdrop-blur-sm text-[10px] font-extrabold text-[#1B2240] shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {sauce.shortName} +${sauce.price.toFixed(2)}
            </span>
          </motion.button>
        )
      })}
    </motion.div>
  )
}

