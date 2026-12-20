import React from 'react'
import { motion } from 'framer-motion'
import { SAUCES as DEFAULT_SAUCES, formatINR } from '../data/menuData'
import { SauceBottleSvg } from './FoodArt'

export function SauceRack({
  sauces = DEFAULT_SAUCES,
  layerCounts = {},
  onAddSauce,
  onStartDrag,
  activeSaucePour,
  disabled,
}) {
  return (
    <motion.div
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, delay: 0.08 }}
      className="flex items-end justify-center gap-3 sm:gap-5 z-20"
    >
      {sauces.map((sauce) => {
        const isPouring = activeSaucePour === sauce.id
        const used = layerCounts[sauce.id] || 0
        const remaining = Math.max(0, (sauce.stock ?? 35) - used)
        const isOut = remaining <= 0
        const isDisabled = disabled || isOut

        return (
          <motion.button
            key={sauce.id}
            type="button"
            disabled={isDisabled}
            onPointerDown={(e) => {
              if (isDisabled) return
              if (e.button !== 0 && e.pointerType === 'mouse') return
              onStartDrag?.(e, {
                kind: 'sauce',
                id: sauce.id,
                label: sauce.shortName,
              })
            }}
            onClick={() => !isDisabled && onAddSauce(sauce.id)}
            whileHover={isDisabled ? {} : { y: -8, scale: 1.06 }}
            whileTap={isDisabled ? {} : { scale: 0.94, y: 2 }}
            animate={isPouring ? { y: -12, scale: 0.9, opacity: 0.35 } : { y: 0, scale: 1, opacity: 1 }}
            className={`group relative flex flex-col items-center focus:outline-none touch-none ${
              isDisabled ? 'opacity-45 cursor-not-allowed' : 'cursor-grab active:cursor-grabbing'
            }`}
            title={
              isOut
                ? `${sauce.name} is out of stock`
                : disabled
                ? 'Start with a bottom bun first!'
                : `Drag or tap ${sauce.name} (+${formatINR(sauce.price)})`
            }
          >
            {isOut && (
              <span className="absolute -top-2 z-10 px-1.5 py-0.5 rounded-full bg-[#E03126] text-white text-[9px] font-extrabold uppercase">
                Out
              </span>
            )}
            <div className="pointer-events-none">
              <SauceBottleSvg sauce={sauce} className="w-12 h-24 sm:w-14 sm:h-28" />
            </div>
            <span className="mt-1 px-2 py-0.5 rounded-full bg-white/80 backdrop-blur-sm text-[10px] font-extrabold text-[#1B2240] shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {sauce.shortName} +{formatINR(sauce.price)}
            </span>
          </motion.button>
        )
      })}
    </motion.div>
  )
}
