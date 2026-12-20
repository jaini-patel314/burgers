import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { formatINR } from '../data/menuData'

export function ThermalReceipt({
  layers,
  selectedSide,
  subtotal,
  tax,
  total,
  totalCalories,
  orderNumber,
  isSubmitting = false,
  checkoutError = '',
  onBackToBuilder,
  onCheckout,
}) {
  const groupedItems = []
  layers.forEach((layer) => {
    const existing = groupedItems.find((g) => g.type === layer.type)
    if (existing) {
      existing.qty += 1
      existing.lineTotal += layer.price
    } else {
      groupedItems.push({
        type: layer.type,
        label: layer.label,
        qty: 1,
        unitPrice: layer.price,
        lineTotal: layer.price,
      })
    }
  })

  return (
    <motion.div
      initial={{ x: -36, opacity: 0, rotate: -2 }}
      animate={{ x: 0, opacity: 1, rotate: -1 }}
      exit={{ x: -36, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="w-full max-w-[300px] lg:max-w-[315px] drop-shadow-[0_20px_30px_rgba(20,10,4,0.38)]"
    >
      <div className="h-3 w-full receipt-zig-top" />

      <div className="bg-[#FBFAF7] px-5 py-4 text-[#1B2240] font-mono-receipt">
        <div className="text-center border-b-2 border-dashed border-[#1B2240]/20 pb-3">
          <div className="font-display font-bold text-2xl text-[#1B36D6] tracking-tight">
            BUN &amp; DONE
          </div>
          <div className="text-[10px] tracking-[0.2em] text-[#1B2240]/60 uppercase mt-0.5">
            CRAFT BURGER KITCHEN
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-[#1B2240]/70">
            <span>ORDER #{orderNumber}</span>
            <span>{totalCalories} KCAL</span>
          </div>
        </div>

        <div className="py-3 border-b-2 border-dashed border-[#1B2240]/20 space-y-1.5 max-h-[210px] overflow-y-auto thin-scroll text-xs">
          {groupedItems.length === 0 && !selectedSide ? (
            <div className="text-center py-4 text-[#1B2240]/45">
              Your box is still empty!
            </div>
          ) : (
            <>
              {groupedItems.map((item) => (
                <div key={item.type} className="flex items-center justify-between gap-2">
                  <span className="truncate">
                    {item.qty}x {item.label.toUpperCase()}
                  </span>
                  <span className="shrink-0 font-bold">
                    {item.lineTotal === 0
                      ? 'INCL.'
                      : formatINR(item.lineTotal, { alwaysDecimals: true })}
                  </span>
                </div>
              ))}
              {selectedSide && (
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-dotted border-[#1B2240]/15">
                  <span className="truncate">
                    1x {selectedSide.name.toUpperCase()}
                  </span>
                  <span className="shrink-0 font-bold">
                    {formatINR(selectedSide.price, { alwaysDecimals: true })}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        <div className="pt-3 space-y-1 text-xs">
          <div className="flex justify-between text-[#1B2240]/70">
            <span>SUBTOTAL</span>
            <span>{formatINR(subtotal, { alwaysDecimals: true })}</span>
          </div>
          <div className="flex justify-between text-[#1B2240]/70">
            <span>GST (5%)</span>
            <span>{formatINR(tax, { alwaysDecimals: true })}</span>
          </div>
          <div className="flex justify-between text-base font-bold pt-1.5 border-t border-[#1B2240]/20 text-[#1B36D6]">
            <span>TOTAL</span>
            <span>{formatINR(total, { alwaysDecimals: true })}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 font-sans">
          {checkoutError && (
            <div className="text-[11px] font-bold text-[#E03126] bg-[#E03126]/10 rounded-lg px-2.5 py-1.5 text-center">
              {checkoutError}
            </div>
          )}

          <button
            type="button"
            onClick={onCheckout}
            disabled={isSubmitting || (layers.length === 0 && !selectedSide)}
            className="w-full py-2.5 px-4 rounded-full bg-[#1B36D6] hover:bg-[#13259E] disabled:opacity-45 disabled:cursor-not-allowed text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
          >
            <span>{isSubmitting ? 'Sending to Kitchen...' : 'Checkout'}</span>
            {!isSubmitting && <ArrowRight className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onBackToBuilder}
            className="w-full py-2 px-4 rounded-full bg-[#EFECE3] hover:bg-[#E4DFD2] text-[#1B2240] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Edit Ingredients</span>
          </button>
        </div>
      </div>

      <div className="h-3 w-full receipt-zig-bottom" />
    </motion.div>
  )
}

export function OrderConfirmationModal({
  orderNumber,
  total,
  layerCount,
  selectedSide,
  onTrackOrder,
  onReset,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
    >
      <div className="relative w-full max-w-md rounded-3xl bg-[#FFD426] p-6 sm:p-8 text-center border-4 border-[#1B36D6] shadow-[0_28px_60px_rgba(0,0,0,0.45)]">
        <div className="mx-auto w-14 h-14 rounded-full bg-[#1B36D6] text-[#FFD426] flex items-center justify-center mb-3 shadow-lg">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-display font-bold text-3xl text-[#1B36D6] tracking-tight">
          Order #{orderNumber} Fired!
        </h3>
        <p className="mt-2 text-sm font-semibold text-[#1B2240]/80">
          Your {layerCount}-layer custom Bun &amp; Done burger
          {selectedSide ? ` & ${selectedSide.name}` : ''} is hitting the grill now.
        </p>

        <div className="mt-5 rounded-2xl bg-white/80 px-4 py-3 flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#1B2240]/60">
            Total Paid
          </span>
          <span className="font-mono-receipt text-xl font-bold text-[#1B36D6]">
            {formatINR(total, { alwaysDecimals: true })}
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onTrackOrder}
            className="w-full py-3 px-6 rounded-full bg-[#1B36D6] hover:bg-[#13259E] text-white font-bold text-sm shadow-lg transition-transform active:scale-95 cursor-pointer"
          >
            Track Order #{orderNumber}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="w-full py-2.5 px-6 rounded-full bg-white/80 hover:bg-white text-[#1B36D6] font-extrabold text-xs shadow-sm transition-colors cursor-pointer"
          >
            Build Another Box
          </button>
        </div>
      </div>
    </motion.div>
  )
}

