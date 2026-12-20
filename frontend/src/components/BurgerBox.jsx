import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BurgerLayerSvg, SideCupSvg, GlovedHandSvg, SauceBottleSvg } from './FoodArt'
import { BurgerIconDoodle } from './BrandLogo'
import { LAYER_STACK_CONFIG, SAUCES } from '../data/menuData'

export function BurgerBox({
  isOpen,
  onOpen,
  layers,
  selectedSide,
  activeSaucePour,
  handPulseKey,
  onRemoveLayer,
  burgerZoneRef,
  sideZoneRef,
  activeDragKind,
  hoverDropZone,
}) {
  const positionedLayers = []
  let currentBottom = 18
  layers.forEach((layer) => {
    const cfg = LAYER_STACK_CONFIG[layer.type] || { height: 18, overlap: 9 }
    positionedLayers.push({
      ...layer,
      bottomPx: currentBottom,
      heightPx: cfg.height,
    })
    currentBottom += cfg.height - cfg.overlap
  })

  const activeSauceObj = activeSaucePour
    ? SAUCES.find((s) => s.id === activeSaucePour)
    : null

  const isBurgerDropTarget = activeDragKind === 'ingredient' || activeDragKind === 'sauce'
  const isSideDropTarget = activeDragKind === 'side'

  if (!isOpen) {
    return (
      <div className="relative flex items-center justify-center py-6">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute -bottom-2 w-[310px] sm:w-[390px] h-16 rounded-[100%] bg-black/45 blur-xl pointer-events-none"
        />

        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ y: 24, opacity: 0, rotate: -3 }}
          animate={{ y: 0, opacity: 1, rotate: -2 }}
          whileHover={{ scale: 1.03, y: -6, rotate: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="relative cursor-pointer focus:outline-none group"
          aria-label="Open Bun & Done burger box"
        >
          <div className="relative w-[300px] sm:w-[390px] h-[215px] sm:h-[260px]">
            <svg viewBox="0 0 400 270" className="w-full h-full drop-shadow-[0_24px_30px_rgba(24,14,4,0.45)]">
              <defs>
                <linearGradient id="closed-lid" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFE14D" />
                  <stop offset="55%" stopColor="#FFD01F" />
                  <stop offset="100%" stopColor="#F2B400" />
                </linearGradient>
                <linearGradient id="closed-front" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#D79A00" />
                  <stop offset="50%" stopColor="#EBB00C" />
                  <stop offset="100%" stopColor="#C98900" />
                </linearGradient>
                <linearGradient id="closed-side" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C78A00" />
                  <stop offset="100%" stopColor="#9B6600" />
                </linearGradient>
              </defs>

              <polygon points="336,52 384,96 368,204 316,158" fill="url(#closed-side)" />
              <polygon points="24,162 318,228 368,204 336,150 56,108" fill="url(#closed-front)" />
              <polygon points="18,132 322,196 318,228 24,162" fill="#E3A600" stroke="#B87E00" strokeWidth="1.5" />
              <polygon points="68,30 358,76 322,196 18,132" fill="url(#closed-lid)" stroke="#F5BD16" strokeWidth="2" />
              <line x1="68" y1="30" x2="358" y2="76" stroke="#FFF29C" strokeWidth="3" opacity="0.7" />
              <line x1="18" y1="132" x2="322" y2="196" stroke="#FFF099" strokeWidth="2" opacity="0.6" />

              <g transform="translate(56, 78) rotate(11)">
                <rect x="0" y="18" width="44" height="5" rx="2.5" fill="#1B36D6" />
                <rect x="6" y="28" width="32" height="4" rx="2" fill="#1B36D6" opacity="0.65" />
              </g>
              <g transform="translate(274, 114) rotate(11)">
                <rect x="0" y="18" width="44" height="5" rx="2.5" fill="#1B36D6" />
                <rect x="6" y="28" width="32" height="4" rx="2" fill="#1B36D6" opacity="0.65" />
              </g>
            </svg>

            <div
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
              style={{ transform: 'translate(-4px, -22px) rotate(10.5deg) skewX(-12deg)' }}
            >
              <div className="flex items-center gap-4">
                <BurgerIconDoodle className="w-8 h-8 sm:w-10 sm:h-10 opacity-90" />
                <div className="text-center">
                  <div className="font-display font-bold text-[#1B36D6] text-2xl sm:text-3xl leading-[0.86] tracking-tight">
                    BUN &amp;
                    <br />
                    DONE
                  </div>
                  <div className="mt-1 text-[9px] sm:text-[10px] font-extrabold tracking-[0.22em] text-[#1B36D6] uppercase">
                    BURGER &amp; FRIES
                  </div>
                </div>
                <BurgerIconDoodle className="w-8 h-8 sm:w-10 sm:h-10 opacity-90" />
              </div>
            </div>
          </div>
        </motion.button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ scale: 0.86, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      className="relative flex flex-col items-center justify-center select-none"
    >
      <div className="absolute -bottom-4 w-[94%] max-w-[540px] h-14 rounded-[100%] bg-black/45 blur-xl pointer-events-none" />

      <div className="relative w-[340px] sm:w-[490px] lg:w-[530px] h-[250px] sm:h-[305px]">
        <motion.div
          initial={{ rotateX: -75, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.05 }}
          className="absolute -top-9 sm:-top-11 left-4 right-4 h-14 sm:h-16 rounded-t-2xl bg-gradient-to-b from-[#FFE257] to-[#F7C314] border-2 border-[#E3A600] shadow-inner flex items-center justify-around px-6 overflow-hidden"
          style={{
            transformOrigin: 'bottom center',
            transform: 'perspective(800px) rotateX(24deg)',
          }}
        >
          <span className="font-display font-bold text-[#1B36D6]/25 text-xs sm:text-sm tracking-widest uppercase">
            BUN &amp; DONE
          </span>
          <span className="font-display font-bold text-[#1B36D6]/25 text-xs sm:text-sm tracking-widest uppercase">
            CRAFTED FRESH
          </span>
          <span className="font-display font-bold text-[#1B36D6]/25 text-xs sm:text-sm tracking-widest uppercase hidden sm:inline">
            BUN &amp; DONE
          </span>
        </motion.div>

        <div
          className="relative w-full h-full rounded-2xl bg-gradient-to-b from-[#FFD836] via-[#FFC814] to-[#E6A400] p-2.5 sm:p-3.5 shadow-[0_24px_45px_rgba(20,10,2,0.5),inset_0_2px_0_rgba(255,248,185,0.8)] border-2 border-[#E5A700]"
          style={{
            transform: 'perspective(1100px) rotateX(10deg)',
          }}
        >
          <div className="absolute -bottom-3 left-2 right-2 h-4 rounded-b-xl bg-gradient-to-b from-[#D49300] to-[#A66E00] -z-10" />

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 w-full h-full">
            {/* LEFT COMPARTMENT — BURGER DROP ZONE */}
            <div
              ref={burgerZoneRef}
              className={`relative rounded-xl parchment-pattern border-2 shadow-[inset_0_8px_18px_rgba(120,76,18,0.16)] overflow-visible flex items-end justify-center transition-all ${
                hoverDropZone === 'burger'
                  ? 'border-[#1B36D6] ring-4 ring-[#1B36D6]/35 bg-[#FFFDF5]'
                  : isBurgerDropTarget
                  ? 'border-[#1B36D6]/70 ring-2 ring-[#1B36D6]/20'
                  : 'border-[#E5CFA2]'
              }`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-[0.14]">
                <span className="font-display font-bold text-[#1B36D6] text-lg sm:text-xl -rotate-12 tracking-wider">
                  BUN &amp; DONE
                </span>
              </div>

              {hoverDropZone === 'burger' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-[98] px-3 py-0.5 rounded-full bg-[#1B36D6] text-white text-[10px] font-extrabold shadow-md whitespace-nowrap pointer-events-none">
                  {activeDragKind === 'sauce' ? 'Release to squeeze!' : 'Release to stack!'}
                </div>
              )}

              {layers.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3 pointer-events-none">
                  <div className="w-28 sm:w-36 h-12 rounded-full border-2 border-dashed border-[#1B36D6]/30 flex items-center justify-center">
                    <span className="text-[11px] sm:text-xs font-bold text-[#1B36D6]/65">
                      Drag or tap bun
                    </span>
                  </div>
                </div>
              )}

              <div className="relative w-[145px] sm:w-[195px] h-full pointer-events-none">
                <AnimatePresence>
                  {positionedLayers.map((layer, index) => (
                    <motion.div
                      key={layer.uid}
                      initial={{ y: -95, scale: 0.85, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      exit={{ y: -40, scale: 0.8, opacity: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 22,
                      }}
                      onClick={(e) => {
                        e.stopPropagation()
                        onRemoveLayer?.(layer.uid)
                      }}
                      title={`Click to remove ${layer.label}`}
                      style={{
                        bottom: `${layer.bottomPx}px`,
                        height: `${layer.heightPx + 22}px`,
                        zIndex: 10 + index,
                      }}
                      className="absolute left-0 right-0 flex items-center justify-center pointer-events-auto cursor-pointer hover:brightness-105 transition-[filter]"
                    >
                      <BurgerLayerSvg type={layer.type} />
                    </motion.div>
                  ))}
                </AnimatePresence>

                <AnimatePresence>
                  {activeSauceObj && (
                    <motion.div
                      key={`pour-${activeSauceObj.id}`}
                      initial={{ y: -80, x: 35, rotate: -15, opacity: 0 }}
                      animate={{ y: -18, x: 12, rotate: -138, opacity: 1 }}
                      exit={{ y: -90, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      style={{
                        bottom: `${Math.min(currentBottom + 36, 185)}px`,
                        zIndex: 90,
                      }}
                      className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
                    >
                      <SauceBottleSvg sauce={activeSauceObj} className="w-12 h-24 sm:w-14 sm:h-28" />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {handPulseKey > 0 && (
                    <motion.div
                      key={handPulseKey}
                      initial={{ x: -34, y: -32, scale: 0.75, opacity: 0, rotate: -18 }}
                      animate={{ x: -6, y: 0, scale: 1, opacity: 1, rotate: -8 }}
                      exit={{ x: -38, y: -24, scale: 0.7, opacity: 0 }}
                      transition={{ duration: 0.34, ease: 'easeOut' }}
                      style={{
                        bottom: `${Math.min(currentBottom + 4, 155)}px`,
                        zIndex: 95,
                      }}
                      className="absolute -left-5 sm:-left-6 pointer-events-none"
                    >
                      <GlovedHandSvg className="w-11 h-11 sm:w-14 sm:h-14" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT COMPARTMENT — SIDE DROP ZONE */}
            <div
              ref={sideZoneRef}
              className={`relative rounded-xl parchment-pattern border-2 shadow-[inset_0_8px_18px_rgba(120,76,18,0.16)] flex items-center justify-center overflow-visible transition-all ${
                hoverDropZone === 'side'
                  ? 'border-[#E03126] ring-4 ring-[#E03126]/35 bg-[#FFFDF5]'
                  : isSideDropTarget
                  ? 'border-[#E03126]/70 ring-2 ring-[#E03126]/20'
                  : 'border-[#E5CFA2]'
              }`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-[0.14]">
                <span className="font-display font-bold text-[#E03126] text-lg sm:text-xl rotate-12 tracking-wider">
                  BETTER TOGETHER
                </span>
              </div>

              {hoverDropZone === 'side' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-[98] px-3 py-0.5 rounded-full bg-[#E03126] text-white text-[10px] font-extrabold shadow-md whitespace-nowrap pointer-events-none">
                  Release side here!
                </div>
              )}

              <AnimatePresence mode="wait">
                {selectedSide ? (
                  <motion.div
                    key={selectedSide.id}
                    initial={{ y: -70, scale: 0.7, rotate: 8, opacity: 0 }}
                    animate={{ y: -8, scale: 1, rotate: -2, opacity: 1 }}
                    exit={{ y: 30, scale: 0.75, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="relative flex flex-col items-center"
                  >
                    <SideCupSvg
                      id={selectedSide.id}
                      className="w-32 h-32 sm:w-40 sm:h-40"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty-side"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center px-3 pointer-events-none"
                  >
                    <div className="w-28 sm:w-36 h-24 rounded-2xl border-2 border-dashed border-[#E03126]/30 flex flex-col items-center justify-center gap-1">
                      <span className="text-[11px] sm:text-xs font-bold text-[#E03126]/65">
                        Drag or tap side
                      </span>
                      <span className="text-[10px] font-semibold text-[#1B2240]/45">
                        Better together →
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
