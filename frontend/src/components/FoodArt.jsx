import React, { useId } from 'react'

export function BurgerLayerSvg({ type }) {
  switch (type) {
    case 'bottom-bun':
      return (
        <svg viewBox="0 0 220 64" className="w-full h-full drop-shadow-[0_8px_10px_rgba(62,32,10,0.35)]">
          <defs>
            <linearGradient id="bbun-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B86B22" />
              <stop offset="30%" stopColor="#DF8F38" />
              <stop offset="75%" stopColor="#F2A94B" />
              <stop offset="100%" stopColor="#B4621D" />
            </linearGradient>
            <radialGradient id="bbun-top" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FFF0CA" />
              <stop offset="72%" stopColor="#F5D59B" />
              <stop offset="100%" stopColor="#DBA357" />
            </radialGradient>
          </defs>
          <path
            d="M22 25 C22 48, 56 58, 110 58 C164 58, 198 48, 198 25 L194 18 L26 18 Z"
            fill="url(#bbun-side)"
          />
          <ellipse cx="110" cy="22" rx="88" ry="20" fill="url(#bbun-top)" stroke="#D99843" strokeWidth="2.5" />
          <ellipse cx="82" cy="21" rx="7" ry="2.2" fill="#E3B977" opacity="0.55" />
          <ellipse cx="136" cy="23" rx="9" ry="2.5" fill="#E3B977" opacity="0.5" />
          <ellipse cx="110" cy="26" rx="12" ry="2.4" fill="#D59E55" opacity="0.45" />
        </svg>
      )

    case 'top-bun':
      return (
        <svg viewBox="0 0 220 90" className="w-full h-full drop-shadow-[0_10px_12px_rgba(45,20,5,0.32)]">
          <defs>
            <radialGradient id="tbun-dome" cx="42%" cy="28%" r="65%">
              <stop offset="0%" stopColor="#FFCA62" />
              <stop offset="45%" stopColor="#F29B34" />
              <stop offset="85%" stopColor="#CE721C" />
              <stop offset="100%" stopColor="#9C4D10" />
            </radialGradient>
            <linearGradient id="tbun-rim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B86217" />
              <stop offset="50%" stopColor="#F6AE49" />
              <stop offset="100%" stopColor="#9E4F12" />
            </linearGradient>
          </defs>
          <path
            d="M20 56 C20 74, 58 82, 110 82 C162 82, 200 74, 200 56 Z"
            fill="url(#tbun-rim)"
          />
          <path
            d="M20 58 C18 22, 54 6, 110 6 C166 6, 202 22, 200 58 C200 70, 162 76, 110 76 C58 76, 20 70, 20 58 Z"
            fill="url(#tbun-dome)"
          />
          <path
            d="M46 32 C62 16, 102 12, 128 18 C108 24, 72 28, 54 42 Z"
            fill="#FFE8AE"
            opacity="0.48"
          />
          {[
            [68, 28, -22], [92, 19, 12], [116, 17, -8], [142, 23, 25],
            [52, 42, -32], [80, 36, 18], [108, 30, -14], [134, 34, 8],
            [162, 38, 34], [66, 49, 10], [98, 46, -24], [126, 47, 16],
            [152, 50, -12], [174, 48, 28],
          ].map(([x, y, rot], idx) => (
            <ellipse
              key={idx}
              cx={x}
              cy={y}
              rx="4.3"
              ry="2.2"
              transform={`rotate(${rot} ${x} ${y})`}
              fill="#FFF4D2"
              stroke="#D8A756"
              strokeWidth="0.6"
            />
          ))}
        </svg>
      )

    case 'aloo-tikki':
      return (
        <svg viewBox="0 0 220 54" className="w-full h-full drop-shadow-[0_6px_8px_rgba(74,42,8,0.38)]">
          <defs>
            <linearGradient id="aloo-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9E5E12" />
              <stop offset="30%" stopColor="#D68E28" />
              <stop offset="70%" stopColor="#E6A339" />
              <stop offset="100%" stopColor="#8F530F" />
            </linearGradient>
            <radialGradient id="aloo-top" cx="46%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#F8C864" />
              <stop offset="65%" stopColor="#D98F28" />
              <stop offset="100%" stopColor="#A86212" />
            </radialGradient>
          </defs>
          <path
            d="M20 24 C18 39, 56 49, 110 49 C164 49, 202 39, 200 24 C200 17, 192 13, 180 12 L40 12 C28 13, 21 17, 20 24 Z"
            fill="url(#aloo-side)"
          />
          <ellipse cx="110" cy="21" rx="89" ry="17" fill="url(#aloo-top)" />
          <ellipse cx="86" cy="20" rx="22" ry="7" fill="#A65E14" opacity="0.28" />
          <ellipse cx="138" cy="23" rx="18" ry="6" fill="#9E5510" opacity="0.25" />
          {[
            [64, 21, '#3D7A2A'], [82, 16, '#4B8E33'], [102, 24, '#3D7A2A'],
            [126, 17, '#4B8E33'], [148, 22, '#3D7A2A'], [166, 19, '#4B8E33'],
            [74, 26, '#8F4210'], [114, 15, '#8F4210'], [134, 26, '#8F4210'],
          ].map(([x, y, c], i) => (
            <circle key={i} cx={x} cy={y} r="2.2" fill={c} opacity="0.8" />
          ))}
          <ellipse cx="110" cy="21" rx="85" ry="14" fill="none" stroke="#FFE196" strokeWidth="1.2" opacity="0.45" />
          <circle cx="34" cy="31" r="3.5" fill="#B56D17" />
          <circle cx="186" cy="30" r="3.5" fill="#B56D17" />
          <circle cx="152" cy="39" r="3" fill="#C77B1D" />
        </svg>
      )

    case 'paneer-tikka':
      return (
        <svg viewBox="0 0 220 56" className="w-full h-full drop-shadow-[0_6px_8px_rgba(78,24,6,0.38)]">
          <defs>
            <linearGradient id="paneer-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9A3310" />
              <stop offset="28%" stopColor="#D65A22" />
              <stop offset="72%" stopColor="#E47131" />
              <stop offset="100%" stopColor="#8E2D0D" />
            </linearGradient>
            <radialGradient id="paneer-top" cx="48%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#F58D3D" />
              <stop offset="65%" stopColor="#D2521D" />
              <stop offset="100%" stopColor="#9C310C" />
            </radialGradient>
          </defs>
          <path
            d="M24 23 C24 38, 56 49, 110 49 C164 49, 196 38, 196 23 C196 15, 186 11, 174 10 L46 10 C34 11, 24 15, 24 23 Z"
            fill="url(#paneer-side)"
          />
          <rect x="40" y="34" width="140" height="7" rx="3.5" fill="#FFF1D6" opacity="0.45" />
          <ellipse cx="110" cy="20" rx="85" ry="16" fill="url(#paneer-top)" />
          <path
            d="M52 17 L88 26 M82 13 L122 25 M116 13 L156 25 M146 15 L176 22"
            stroke="#591704"
            strokeWidth="3.6"
            strokeLinecap="round"
            opacity="0.62"
          />
          {[
            [68, 22], [98, 17], [130, 23], [158, 17],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="3.8" ry="1.8" fill="#3B872B" opacity="0.85" />
          ))}
          <ellipse cx="78" cy="18" rx="12" ry="3" fill="#FFC17E" opacity="0.4" />
        </svg>
      )

    case 'veg-patty':
      return (
        <svg viewBox="0 0 220 54" className="w-full h-full drop-shadow-[0_6px_8px_rgba(38,54,14,0.38)]">
          <defs>
            <linearGradient id="veg-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6C5219" />
              <stop offset="30%" stopColor="#A58632" />
              <stop offset="70%" stopColor="#BE9A3B" />
              <stop offset="100%" stopColor="#614915" />
            </linearGradient>
            <radialGradient id="veg-top" cx="46%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#D7B758" />
              <stop offset="68%" stopColor="#A3832D" />
              <stop offset="100%" stopColor="#72581A" />
            </radialGradient>
          </defs>
          <path
            d="M19 24 C18 39, 55 49, 110 49 C165 49, 202 39, 201 24 C200 17, 192 13, 180 12 L40 12 C28 13, 20 17, 19 24 Z"
            fill="url(#veg-side)"
          />
          <ellipse cx="110" cy="21" rx="89" ry="17" fill="url(#veg-top)" />
          {[
            [56, 21, '#4CAF38'], [82, 16, '#E86E24'], [104, 24, '#4CAF38'],
            [124, 15, '#FFD43B'], [146, 22, '#E86E24'], [168, 19, '#4CAF38'],
            [70, 26, '#FFD43B'], [94, 19, '#4CAF38'], [134, 25, '#FFD43B'],
            [156, 26, '#4CAF38'], [114, 18, '#E86E24'],
          ].map(([x, y, c], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill={c} stroke="#594514" strokeWidth="0.6" />
          ))}
          <circle cx="32" cy="30" r="3.4" fill="#8C6E21" />
          <circle cx="188" cy="30" r="3.2" fill="#8C6E21" />
        </svg>
      )

    case 'corn-cheese':
      return (
        <svg viewBox="0 0 220 54" className="w-full h-full drop-shadow-[0_6px_8px_rgba(92,62,6,0.35)]">
          <defs>
            <linearGradient id="corn-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A97410" />
              <stop offset="30%" stopColor="#E5A824" />
              <stop offset="72%" stopColor="#F5C33B" />
              <stop offset="100%" stopColor="#9C680D" />
            </linearGradient>
            <radialGradient id="corn-top" cx="48%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#FFE675" />
              <stop offset="66%" stopColor="#EEB128" />
              <stop offset="100%" stopColor="#B87D10" />
            </radialGradient>
          </defs>
          <path
            d="M20 24 C19 39, 56 49, 110 49 C164 49, 201 39, 200 24 C200 17, 192 13, 180 12 L40 12 C28 13, 21 17, 20 24 Z"
            fill="url(#corn-side)"
          />
          <ellipse cx="110" cy="21" rx="89" ry="17" fill="url(#corn-top)" />
          <path
            d="M46 28 C58 34, 72 30, 82 36 C96 42, 114 34, 128 38 C144 41, 160 32, 174 34"
            stroke="#FFF4B8"
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />
          {[
            [62, 19], [78, 24], [96, 17], [112, 23],
            [128, 16], [146, 22], [162, 18], [86, 21], [138, 20],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="4.2" ry="2.8" fill="#FFD92E" stroke="#C9870C" strokeWidth="0.8" />
          ))}
          <ellipse cx="104" cy="14" rx="14" ry="3.5" fill="#FFF9D6" opacity="0.55" />
        </svg>
      )

    case 'patty':
      return (
        <svg viewBox="0 0 220 56" className="w-full h-full drop-shadow-[0_6px_8px_rgba(32,12,4,0.45)]">
          <defs>
            <linearGradient id="patty-crust" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B1A0E" />
              <stop offset="28%" stopColor="#69311B" />
              <stop offset="68%" stopColor="#7A3A21" />
              <stop offset="100%" stopColor="#35160B" />
            </linearGradient>
            <radialGradient id="patty-top" cx="48%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#854227" />
              <stop offset="70%" stopColor="#582715" />
              <stop offset="100%" stopColor="#3B190C" />
            </radialGradient>
          </defs>
          <path
            d="M16 25 C14 39, 54 50, 110 50 C166 50, 206 40, 204 25 C204 18, 196 14, 184 13 L36 13 C24 14, 17 18, 16 25 Z"
            fill="url(#patty-crust)"
          />
          <ellipse cx="110" cy="21" rx="92" ry="18" fill="url(#patty-top)" />
          <path d="M46 18 L86 27 M76 14 L124 27 M114 14 L160 26 M148 16 L180 23" stroke="#2D1107" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
          <ellipse cx="78" cy="22" rx="14" ry="4" fill="#9E5739" opacity="0.35" />
          <ellipse cx="144" cy="20" rx="12" ry="3.5" fill="#9E5739" opacity="0.3" />
          <circle cx="26" cy="30" r="4.5" fill="#4B2112" />
          <circle cx="192" cy="31" r="4" fill="#471F10" />
          <circle cx="164" cy="40" r="3.5" fill="#5A2815" />
        </svg>
      )

    case 'cheese':
      return (
        <svg viewBox="0 0 220 56" className="w-full h-full drop-shadow-[0_4px_6px_rgba(80,45,0,0.3)]">
          <defs>
            <linearGradient id="cheddar-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE14D" />
              <stop offset="55%" stopColor="#FFB81C" />
              <stop offset="100%" stopColor="#EB8A00" />
            </linearGradient>
          </defs>
          <path
            d="M22 22 C44 10, 96 6, 126 6 C158 6, 192 14, 200 24 C194 31, 184 36, 174 44 C166 51, 158 47, 150 38 C134 36, 120 40, 108 50 C96 58, 86 46, 78 39 C58 37, 42 40, 28 38 C20 37, 17 28, 22 22 Z"
            fill="url(#cheddar-grad)"
            stroke="#E28200"
            strokeWidth="1.5"
          />
          <path
            d="M42 18 C78 12, 134 11, 168 18"
            stroke="#FFF2A6"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.65"
            fill="none"
          />
        </svg>
      )

    case 'bacon':
      return (
        <svg viewBox="0 0 220 48" className="w-full h-full drop-shadow-[0_4px_6px_rgba(60,12,8,0.35)]">
          <path
            d="M24 22 C48 12, 82 26, 114 16 C146 6, 178 20, 198 14 C202 20, 198 28, 190 29 C168 32, 144 18, 116 28 C84 38, 50 24, 26 32 C20 32, 19 25, 24 22 Z"
            fill="#A63221"
            stroke="#6C1A10"
            strokeWidth="1.4"
          />
          <path
            d="M32 25 C56 17, 86 28, 116 20 C146 12, 172 22, 190 19"
            stroke="#F4B79F"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />
          <path
            d="M30 31 C58 21, 90 36, 122 25 C154 15, 176 30, 194 25 C197 31, 192 38, 184 39 C162 42, 142 29, 118 37 C86 47, 56 34, 32 41 C26 40, 25 34, 30 31 Z"
            fill="#BD3E2A"
            stroke="#731C10"
            strokeWidth="1.4"
          />
          <path
            d="M38 34 C64 26, 94 38, 124 29 C152 21, 172 32, 186 30"
            stroke="#FAD0BF"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
        </svg>
      )

    case 'lettuce':
      return (
        <svg viewBox="0 0 220 50" className="w-full h-full drop-shadow-[0_4px_6px_rgba(20,58,15,0.28)]">
          <defs>
            <linearGradient id="let-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9CE056" />
              <stop offset="65%" stopColor="#4CAF38" />
              <stop offset="100%" stopColor="#2D7E22" />
            </linearGradient>
          </defs>
          <path
            d="M16 26 C18 14, 34 14, 46 18 C58 8, 80 10, 92 16 C106 6, 126 8, 138 16 C154 9, 174 12, 184 20 C198 18, 208 26, 198 34 C190 42, 172 36, 160 42 C146 48, 128 38, 112 43 C96 48, 80 38, 64 42 C48 46, 32 38, 22 36 C12 34, 13 29, 16 26 Z"
            fill="url(#let-grad)"
            stroke="#328725"
            strokeWidth="1.5"
          />
          <path
            d="M28 28 C44 20, 62 30, 80 22 C98 15, 118 28, 138 22 C158 16, 176 28, 190 25"
            stroke="#D3F89B"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
        </svg>
      )

    case 'pickles':
      return (
        <svg viewBox="0 0 220 42" className="w-full h-full drop-shadow-[0_3px_5px_rgba(24,48,14,0.3)]">
          {[
            { cx: 64, cy: 23, rx: 32, ry: 11 },
            { cx: 152, cy: 22, rx: 33, ry: 11 },
            { cx: 108, cy: 25, rx: 35, ry: 12 },
          ].map((p, i) => (
            <g key={i}>
              <ellipse cx={p.cx} cy={p.cy + 4} rx={p.rx} ry={p.ry} fill="#3E6E24" />
              <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill="#76B043" stroke="#457A29" strokeWidth="2" />
              <ellipse cx={p.cx} cy={p.cy} rx={p.rx * 0.72} ry={p.ry * 0.65} fill="#A7D66E" />
              <circle cx={p.cx - 8} cy={p.cy} r="1.5" fill="#5D8C34" />
              <circle cx={p.cx + 7} cy={p.cy - 2} r="1.5" fill="#5D8C34" />
              <circle cx={p.cx + 2} cy={p.cy + 2.5} r="1.3" fill="#5D8C34" />
            </g>
          ))}
        </svg>
      )

    case 'tomato':
      return (
        <svg viewBox="0 0 220 44" className="w-full h-full drop-shadow-[0_4px_6px_rgba(95,12,8,0.32)]">
          {[
            { cx: 76, cy: 22 },
            { cx: 144, cy: 23 },
          ].map((t, i) => (
            <g key={i}>
              <ellipse cx={t.cx} cy={t.cy + 5} rx="46" ry="13" fill="#9E1B12" />
              <ellipse cx={t.cx} cy={t.cy} rx="46" ry="13" fill="#E93B2D" stroke="#B62217" strokeWidth="1.8" />
              <ellipse cx={t.cx} cy={t.cy} rx="38" ry="9.5" fill="#F25B4A" />
              <ellipse cx={t.cx - 16} cy={t.cy} rx="10" ry="4" fill="#D22F22" />
              <ellipse cx={t.cx + 16} cy={t.cy} rx="10" ry="4" fill="#D22F22" />
              <circle cx={t.cx - 18} cy={t.cy} r="1.3" fill="#FFE6A8" />
              <circle cx={t.cx - 12} cy={t.cy + 1.5} r="1.3" fill="#FFE6A8" />
              <circle cx={t.cx + 14} cy={t.cy - 1} r="1.3" fill="#FFE6A8" />
              <circle cx={t.cx + 20} cy={t.cy + 1} r="1.3" fill="#FFE6A8" />
            </g>
          ))}
        </svg>
      )

    case 'onion':
      return (
        <svg viewBox="0 0 220 40" className="w-full h-full drop-shadow-[0_3px_5px_rgba(68,14,50,0.28)]">
          {[
            { cx: 72, cy: 20, rx: 38, ry: 11 },
            { cx: 144, cy: 21, rx: 38, ry: 11 },
            { cx: 108, cy: 23, rx: 40, ry: 12 },
          ].map((o, i) => (
            <g key={i}>
              <ellipse cx={o.cx} cy={o.cy} rx={o.rx} ry={o.ry} fill="none" stroke="#8E2869" strokeWidth="5.5" />
              <ellipse cx={o.cx} cy={o.cy} rx={o.rx - 2} ry={o.ry - 1} fill="none" stroke="#F6DFEE" strokeWidth="2" />
              <ellipse cx={o.cx} cy={o.cy} rx={o.rx * 0.58} ry={o.ry * 0.58} fill="none" stroke="#A63C80" strokeWidth="4" />
            </g>
          ))}
        </svg>
      )

    case 'ketchup':
    case 'mustard':
    case 'special': {
      const palette =
        type === 'ketchup'
          ? { main: '#E12D26', hi: '#FF7B73', edge: '#9D1812' }
          : type === 'mustard'
          ? { main: '#F4B400', hi: '#FFE678', edge: '#BA8300' }
          : { main: '#F59B42', hi: '#FFD19C', edge: '#C86919' }
      return (
        <svg viewBox="0 0 220 34" className="w-full h-full drop-shadow-[0_2px_3px_rgba(0,0,0,0.22)]">
          <path
            d="M44 18 C58 8, 72 28, 90 16 C106 6, 120 27, 138 15 C154 6, 168 24, 180 15"
            fill="none"
            stroke={palette.edge}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M44 16 C58 6, 72 26, 90 14 C106 4, 120 25, 138 13 C154 4, 168 22, 180 13"
            fill="none"
            stroke={palette.main}
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M47 14 C60 6, 73 22, 90 12 C106 4, 120 21, 138 11 C153 4, 166 19, 177 12"
            fill="none"
            stroke={palette.hi}
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.75"
          />
        </svg>
      )
    }

    default:
      return null
  }
}

function TraySparkle({ x, y, r = 5, fill = '#FFF4A3', stroke = '#B97800' }) {
  const d = `M ${x} ${y - r} Q ${x + r * 0.22} ${y - r * 0.22} ${x + r} ${y} Q ${x + r * 0.22} ${y + r * 0.22} ${x} ${y + r} Q ${x - r * 0.22} ${y + r * 0.22} ${x - r} ${y} Q ${x - r * 0.22} ${y - r * 0.22} ${x} ${y - r} Z`
  return <path d={d} fill={fill} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
}

function CuteFace({ x, y, wink = false, blush = '#FF8A80', mouth = 'smile', stroke = '#1B2240', scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="-12" cy="3.5" rx="3.8" ry="2.2" fill={blush} opacity="0.72" />
      <ellipse cx="12" cy="3.5" rx="3.8" ry="2.2" fill={blush} opacity="0.72" />
      <circle cx="-7" cy="-1.5" r="2.8" fill={stroke} />
      <circle cx="-6" cy="-2.5" r="1" fill="#FFFFFF" />
      {wink ? (
        <path d="M4 -1 Q7 -5 10 -1" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <>
          <circle cx="7" cy="-1.5" r="2.8" fill={stroke} />
          <circle cx="8" cy="-2.5" r="1" fill="#FFFFFF" />
        </>
      )}
      {mouth === 'grin' ? (
        <>
          <path d="M-5.5 3.5 Q0 10.5 5.5 3.5 Z" fill={stroke} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M-3 6.5 Q0 8.5 3 6.5" fill="#FF6B6B" />
        </>
      ) : mouth === 'ooh' ? (
        <ellipse cx="0" cy="5.5" rx="2.6" ry="3.2" fill={stroke} />
      ) : (
        <path d="M-4.5 3.8 Q0 8.5 4.5 3.8" fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
      )}
    </g>
  )
}

export function TrayContentSvg({ id }) {
  switch (id) {
    case 'bun':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          {/* Soft shadow */}
          <ellipse cx="70" cy="68" rx="46" ry="6" fill="#C9A26B" opacity="0.28" />
          {/* Bottom bun buddy peeking behind left */}
          <g transform="translate(-8, 6) rotate(-8 50 48)">
            <path d="M22 46 C22 60, 74 60, 74 46 L72 38 L24 38 Z" fill="#D98324" stroke="#7A3C08" strokeWidth="2.8" strokeLinejoin="round" />
            <ellipse cx="48" cy="39" rx="25" ry="9" fill="#FFECBE" stroke="#C98328" strokeWidth="2.2" />
            <CuteFace x={48} y={50} wink={false} mouth="smile" scale={0.62} />
          </g>
          {/* Chubby top sesame bun hero */}
          <g transform="translate(8, 2) rotate(5 82 46)">
            <path d="M40 54 C38 22, 120 22, 118 54 C118 65, 40 65, 40 54 Z" fill="#F29E33" stroke="#7A3C08" strokeWidth="3" strokeLinejoin="round" />
            <path d="M44 51 C44 28, 114 28, 114 51" fill="none" stroke="#FFCE6B" strokeWidth="4" opacity="0.55" strokeLinecap="round" />
            <ellipse cx="64" cy="34" rx="3.8" ry="2" transform="rotate(-18 64 34)" fill="#FFF6D6" stroke="#B8761A" strokeWidth="0.9" />
            <ellipse cx="80" cy="29" rx="4" ry="2" transform="rotate(8 80 29)" fill="#FFF6D6" stroke="#B8761A" strokeWidth="0.9" />
            <ellipse cx="96" cy="35" rx="3.8" ry="2" transform="rotate(24 96 35)" fill="#FFF6D6" stroke="#B8761A" strokeWidth="0.9" />
            <CuteFace x={79} y={48} wink={true} mouth="grin" scale={0.92} />
          </g>
          <TraySparkle x={122} y={18} r={6} fill="#FFF5A6" stroke="#B07408" />
          <TraySparkle x={20} y={24} r={4.5} fill="#FFFFFF" stroke="#1B36D6" />
        </svg>
      )

    case 'patty':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="44" ry="6" fill="#6B341E" opacity="0.22" />
          {/* Little sizzle steam curls */}
          <path d="M44 22 C40 15, 48 12, 44 6" fill="none" stroke="#E07D42" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
          <path d="M98 20 C102 13, 94 10, 98 4" fill="none" stroke="#E07D42" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
          {/* Chubby smash patty */}
          <path d="M26 36 C24 54, 42 64, 70 64 C98 64, 116 54, 114 36 C114 22, 96 16, 70 16 C44 16, 26 22, 26 36 Z" fill="#6E331C" stroke="#361408" strokeWidth="3.2" />
          <ellipse cx="70" cy="31" rx="41" ry="13" fill="#8C472A" />
          {/* Grill marks */}
          <path d="M46 25 L62 31 M66 22 L84 30 M86 24 L100 29" stroke="#361408" strokeWidth="3.2" strokeLinecap="round" opacity="0.55" />
          <CuteFace x={70} y={46} wink={false} mouth="grin" blush="#FF9A8B" stroke="#FFF6E8" scale={0.95} />
          <TraySparkle x={118} y={24} r={5.5} fill="#FFD426" stroke="#8F4C00" />
          <circle cx="24" cy="28" r="2.6" fill="#FF9248" />
        </svg>
      )

    case 'bacon':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="42" ry="5.5" fill="#8F281A" opacity="0.18" />
          {/* Back wavy bacon strip */}
          <g transform="translate(0, -10) rotate(-4 70 36)">
            <path d="M20 34 C38 20, 58 42, 78 28 C96 16, 112 34, 122 24 C126 32, 122 42, 114 44 C94 48, 76 32, 58 46 C40 58, 26 42, 18 46 C14 43, 15 37, 20 34 Z" fill="#B83B28" stroke="#61180E" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M26 38 C42 28, 60 44, 78 33 C94 23, 108 36, 116 32" fill="none" stroke="#F8C2AE" strokeWidth="4" strokeLinecap="round" />
          </g>
          {/* Front dancing hero bacon */}
          <g transform="translate(0, 12) rotate(3 70 42)">
            <path d="M18 32 C38 18, 58 40, 78 26 C98 14, 112 32, 122 22 C128 31, 124 44, 114 46 C94 50, 76 34, 58 48 C38 60, 24 44, 16 48 C12 43, 13 36, 18 32 Z" fill="#D44832" stroke="#61180E" strokeWidth="3" strokeLinejoin="round" />
            <path d="M24 37 C42 26, 60 43, 78 32 C94 22, 108 35, 117 31" fill="none" stroke="#FFD6C4" strokeWidth="4.2" strokeLinecap="round" />
            <CuteFace x={70} y={37} wink={true} mouth="smile" blush="#FFB0A8" stroke="#FFF8EC" scale={0.82} />
          </g>
          <TraySparkle x={122} y={16} r={5.5} fill="#FFF2A0" stroke="#A65A00" />
          <TraySparkle x={20} y={20} r={4} fill="#FFD426" stroke="#8F4C00" />
        </svg>
      )

    case 'aloo-tikki':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="44" ry="6" fill="#A66212" opacity="0.24" />
          {/* Chubby golden spiced potato patty */}
          <path d="M24 38 C22 56, 40 65, 70 65 C100 65, 118 56, 116 38 C116 21, 98 15, 70 15 C42 15, 24 21, 24 38 Z" fill="#E39729" stroke="#7A4206" strokeWidth="3.2" />
          <ellipse cx="70" cy="30" rx="42" ry="13" fill="#FFD166" />
          {/* Coriander flecks & golden crisp spots */}
          <circle cx="42" cy="28" r="2.6" fill="#3B872B" />
          <circle cx="96" cy="25" r="2.6" fill="#3B872B" />
          <circle cx="58" cy="22" r="2.2" fill="#3B872B" />
          <circle cx="80" cy="27" r="2" fill="#B8560C" opacity="0.7" />
          <circle cx="104" cy="35" r="2" fill="#B8560C" opacity="0.65" />
          {/* Little mint leaf garnish on top */}
          <path d="M70 17 C62 8, 72 4, 76 14 C82 5, 92 10, 82 18 Z" fill="#4CAF38" stroke="#245E1A" strokeWidth="2" strokeLinejoin="round" />
          <CuteFace x={70} y={46} wink={true} mouth="grin" blush="#FF9370" stroke="#4D2705" scale={0.95} />
          <TraySparkle x={22} y={24} r={5} fill="#FFF5A6" stroke="#A66500" />
          <TraySparkle x={120} y={20} r={4.5} fill="#FFFFFF" stroke="#248A3D" />
        </svg>
      )

    case 'paneer-tikka':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="42" ry="6" fill="#8C2B0C" opacity="0.24" />
          {/* Chunky rounded tandoori paneer block */}
          <rect x="28" y="18" width="84" height="46" rx="14" fill="#DC5822" stroke="#6E2008" strokeWidth="3.2" />
          {/* Creamy paneer center strip */}
          <rect x="36" y="51" width="68" height="8" rx="4" fill="#FFF3D6" opacity="0.65" />
          {/* Top glossy orange tikka glaze */}
          <rect x="32" y="21" width="76" height="14" rx="7" fill="#FF9248" opacity="0.6" />
          {/* Char grill marks */}
          <path d="M44 20 L54 30 M64 19 L76 30 M86 20 L96 29" stroke="#591504" strokeWidth="3.2" strokeLinecap="round" opacity="0.65" />
          {/* Cute leaf tuft */}
          <path d="M42 18 C34 10, 44 6, 48 16" fill="#4CAF38" stroke="#245E1A" strokeWidth="2" strokeLinecap="round" />
          <CuteFace x={70} y={44} wink={false} mouth="smile" blush="#FFC2A6" stroke="#FFF8EB" scale={0.95} />
          <TraySparkle x={120} y={20} r={5.5} fill="#FFD426" stroke="#8F3B00" />
          <circle cx="20" cy="30" r="2.8" fill="#FF7B3B" />
        </svg>
      )

    case 'veg-patty':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="44" ry="6" fill="#5D4C16" opacity="0.24" />
          {/* Cute sprout on top */}
          <path d="M70 18 L70 9" stroke="#2D7E22" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M70 12 C58 4, 52 14, 66 15 Z" fill="#77D44C" stroke="#245E1A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M70 11 C82 3, 88 13, 74 14 Z" fill="#59BF35" stroke="#245E1A" strokeWidth="2" strokeLinejoin="round" />
          {/* Plump veggie patty */}
          <path d="M24 38 C22 56, 40 65, 70 65 C100 65, 118 56, 116 38 C116 21, 98 16, 70 16 C42 16, 24 21, 24 38 Z" fill="#B59333" stroke="#594510" strokeWidth="3.2" />
          <ellipse cx="70" cy="30" rx="42" ry="12" fill="#DEC162" />
          {/* Happy peas, carrots & corn peeks */}
          <circle cx="42" cy="29" r="4" fill="#4CAF38" stroke="#245E1A" strokeWidth="1.2" />
          <circle cx="56" cy="24" r="3.6" fill="#FF7B2B" stroke="#8C3A08" strokeWidth="1.2" />
          <circle cx="86" cy="25" r="3.8" fill="#FFD92E" stroke="#9C6A08" strokeWidth="1.2" />
          <circle cx="100" cy="31" r="4" fill="#4CAF38" stroke="#245E1A" strokeWidth="1.2" />
          <CuteFace x={70} y={46} wink={false} mouth="grin" blush="#FF9A8B" stroke="#3D2E08" scale={0.95} />
          <TraySparkle x={20} y={24} r={4.5} fill="#C9F78B" stroke="#248A3D" />
          <TraySparkle x={122} y={24} r={5} fill="#FFF5A6" stroke="#8F6A00" />
        </svg>
      )

    case 'corn-cheese':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="44" ry="6" fill="#A67410" opacity="0.24" />
          {/* Golden patty base */}
          <path d="M24 38 C22 56, 40 65, 70 65 C100 65, 118 56, 116 38 C116 21, 98 15, 70 15 C42 15, 24 21, 24 38 Z" fill="#F0B424" stroke="#7D5206" strokeWidth="3.2" />
          {/* Melty stretchy cheese wave */}
          <path d="M26 32 C38 22, 102 22, 114 32 C110 42, 100 34, 92 42 C84 48, 76 34, 66 40 C56 46, 48 34, 38 40 C30 43, 25 36, 26 32 Z" fill="#FFF2A6" stroke="#B87D10" strokeWidth="2" strokeLinejoin="round" />
          {/* Sweet corn kernels */}
          {[
            [44, 24], [60, 20], [78, 20], [96, 24],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="5" ry="3.4" fill="#FFD426" stroke="#9C6506" strokeWidth="1.3" />
          ))}
          <CuteFace x={70} y={48} wink={true} mouth="smile" blush="#FF9A8B" stroke="#4D2E05" scale={0.92} />
          <TraySparkle x={122} y={18} r={5.5} fill="#FFF7A8" stroke="#A66500" />
          <TraySparkle x={18} y={28} r={4.5} fill="#FFFFFF" stroke="#B87D10" />
        </svg>
      )

    case 'cheese':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="42" ry="5.5" fill="#C47E00" opacity="0.2" />
          {/* Goofy melting cheddar diamond drape */}
          <path
            d="M22 30 Q70 10 118 30 L108 52 Q100 66 94 52 Q84 48 76 62 Q68 72 60 54 Q46 50 38 58 Q30 62 28 48 Z"
            fill="#FFC124"
            stroke="#8F5300"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M36 30 Q70 18 102 30" fill="none" stroke="#FFF4A6" strokeWidth="4" strokeLinecap="round" opacity="0.78" />
          {/* Cute cheese holes */}
          <circle cx="44" cy="40" r="3.2" fill="#E69200" opacity="0.55" />
          <circle cx="96" cy="40" r="2.8" fill="#E69200" opacity="0.55" />
          <CuteFace x={70} y={40} wink={false} mouth="grin" blush="#FF8A65" stroke="#4A2A00" scale={0.94} />
          <TraySparkle x={120} y={20} r={5} fill="#FFF7A8" stroke="#A66500" />
        </svg>
      )

    case 'lettuce':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="44" ry="5.5" fill="#2D7E22" opacity="0.22" />
          {/* Bouncy ruffled cloud lettuce */}
          <path
            d="M24 44 C16 32, 28 18, 42 22 C48 10, 68 8, 76 18 C88 8, 108 14, 108 26 C124 28, 126 44, 112 52 C106 64, 88 64, 76 58 C64 66, 46 64, 38 56 C24 58, 18 50, 24 44 Z"
            fill="#66CC42"
            stroke="#1F6118"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M36 28 C52 18, 86 18, 100 28"
            fill="none"
            stroke="#C8FA8E"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Cute dewdrop */}
          <path d="M106 18 C103 23, 109 23, 106 18 Z" fill="#9EEBFF" stroke="#1B75B0" strokeWidth="1.2" />
          <CuteFace x={70} y={40} wink={false} mouth="smile" blush="#FF9EB5" stroke="#163D12" scale={0.96} />
          <TraySparkle x={20} y={20} r={4.5} fill="#E6FFB0" stroke="#248A3D" />
        </svg>
      )

    case 'pickles':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="42" ry="5.5" fill="#2D5718" opacity="0.22" />
          {/* Left cheeky pickle coin */}
          <g transform="translate(-14, -4) rotate(-14 54 44)">
            <circle cx="54" cy="44" r="21" fill="#78BD42" stroke="#295914" strokeWidth="3" />
            <circle cx="54" cy="44" r="15" fill="#B6E67A" stroke="#538F28" strokeWidth="1.8" strokeDasharray="5 4" />
            <CuteFace x={54} y={44} wink={false} mouth="smile" blush="#FF9EB5" stroke="#1D400E" scale={0.68} />
          </g>
          {/* Right winking hero pickle coin */}
          <g transform="translate(14, 4) rotate(10 78 44)">
            <circle cx="78" cy="44" r="24" fill="#82C946" stroke="#295914" strokeWidth="3.2" />
            <circle cx="78" cy="44" r="17.5" fill="#C4EE88" stroke="#538F28" strokeWidth="1.8" strokeDasharray="6 4" />
            <CuteFace x={78} y={44} wink={true} mouth="grin" blush="#FF9EB5" stroke="#1D400E" scale={0.78} />
          </g>
          <TraySparkle x={122} y={18} r={5} fill="#FFF7A8" stroke="#3B7A22" />
        </svg>
      )

    case 'tomato':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="38" ry="5.5" fill="#9E1B12" opacity="0.24" />
          {/* Plump juicy tomato buddy */}
          <circle cx="70" cy="42" r="27" fill="#F03E2E" stroke="#7A120A" strokeWidth="3.2" />
          <path d="M52 28 C58 21, 70 19, 78 21" fill="none" stroke="#FF9B8E" strokeWidth="4.2" strokeLinecap="round" opacity="0.75" />
          {/* Cute leafy stem crown */}
          <path d="M70 17 L64 8 L70 13 L76 7 L73 16 L83 14 L73 19 L70 24 L67 19 L57 15 Z" fill="#4CAF38" stroke="#1E5C15" strokeWidth="2" strokeLinejoin="round" />
          <CuteFace x={70} y={45} wink={false} mouth="smile" blush="#FFB0A8" stroke="#4D0A06" scale={0.96} />
          <TraySparkle x={116} y={24} r={5.5} fill="#FFF7A8" stroke="#B82217" />
          <TraySparkle x={24} y={26} r={4} fill="#FFFFFF" stroke="#E03126" />
        </svg>
      )

    case 'onion':
      return (
        <svg viewBox="0 0 140 80" className="w-full h-full">
          <ellipse cx="70" cy="68" rx="40" ry="5.5" fill="#681A4B" opacity="0.22" />
          {/* Back lilac ring */}
          <circle cx="54" cy="38" r="22" fill="#F2D8EB" stroke="#7D205B" strokeWidth="3" />
          <circle cx="54" cy="38" r="14" fill="none" stroke="#B24289" strokeWidth="3.2" />
          <circle cx="54" cy="38" r="7" fill="none" stroke="#D174AF" strokeWidth="2.5" />
          {/* Front hero red onion ring */}
          <circle cx="80" cy="42" r="24" fill="#F9E8F4" stroke="#6E1A50" strokeWidth="3.2" />
          <circle cx="80" cy="42" r="17" fill="none" stroke="#A6347C" strokeWidth="4" />
          <circle cx="80" cy="42" r="10.5" fill="#FFFFFF" opacity="0.7" />
          <CuteFace x={80} y={42} wink={false} mouth="ooh" blush="#FF9ED6" stroke="#4A0F35" scale={0.78} />
          <TraySparkle x={118} y={18} r={5} fill="#FFE6FA" stroke="#7D205B" />
          <TraySparkle x={24} y={24} r={4} fill="#FFFFFF" stroke="#8E2869" />
        </svg>
      )

    default:
      return null
  }
}

function SparkleStar({ x, y, r = 5, fill = '#FFF4A3', stroke = '#B97800' }) {
  const d = `M ${x} ${y - r} Q ${x + r * 0.22} ${y - r * 0.22} ${x + r} ${y} Q ${x + r * 0.22} ${y + r * 0.22} ${x} ${y + r} Q ${x - r * 0.22} ${y + r * 0.22} ${x - r} ${y} Q ${x - r * 0.22} ${y - r * 0.22} ${x} ${y - r} Z`
  return <path d={d} fill={fill} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
}

export function SideCupSvg({ id, className = 'w-28 h-28' }) {
  const uid = useId().replace(/:/g, '')

  if (id === 'classic-fries') {
    return (
      <svg viewBox="0 0 160 165" className={`${className} drop-shadow-[0_10px_14px_rgba(32,18,6,0.34)]`}>
        <defs>
          <linearGradient id={`cf-box-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C92219" />
            <stop offset="35%" stopColor="#EC3B2F" />
            <stop offset="78%" stopColor="#FF5244" />
            <stop offset="100%" stopColor="#B81D14" />
          </linearGradient>
          <linearGradient id={`cf-fry-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFE15B" />
            <stop offset="65%" stopColor="#FFC12B" />
            <stop offset="100%" stopColor="#E6970F" />
          </linearGradient>
          <clipPath id={`cf-clip-${uid}`}>
            <path d="M26 70 Q50 86 80 86 Q110 86 134 70 L118 144 Q115 154 102 154 L58 154 Q45 154 42 144 Z" />
          </clipPath>
        </defs>

        {/* Little happy steam curls */}
        <path
          d="M52 24 C47 16, 57 12, 52 5"
          fill="none"
          stroke="#FFF8E2"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M108 26 C113 18, 103 14, 108 7"
          fill="none"
          stroke="#FFF8E2"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Back carton scoop */}
        <path
          d="M28 68 C30 48, 52 40, 80 40 C108 40, 130 48, 132 68 L122 86 L38 86 Z"
          fill="#9E160F"
          stroke="#59120D"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Joyful fan burst of chunky golden fries */}
        <g stroke="#8F4C00" strokeWidth="2.4" strokeLinejoin="round">
          {[
            [33, 38, -24, 13, 56],
            [44, 24, -15, 13, 68],
            [56, 17, -8, 13, 72],
            [93, 18, 9, 13, 72],
            [106, 26, 18, 13, 66],
            [115, 42, 26, 12, 52],
          ].map(([x, y, rot, w, h], idx) => (
            <g key={`b-${idx}`} transform={`rotate(${rot} ${x + w / 2} ${y + h})`}>
              <rect x={x} y={y} width={w} height={h} rx="4" fill="#F09B14" />
              <rect x={x + 2} y={y + 3} width="3" height={h - 14} rx="1.5" fill="#FFE68A" opacity="0.6" stroke="none" />
            </g>
          ))}

          {/* Front tall cheeky hero fries */}
          {[
            [49, 32, -11, 13, 60],
            [63, 16, -4, 14, 74],
            [75, 10, 2, 14, 80],
            [86, 22, 11, 13, 68],
            [99, 34, 18, 13, 58],
          ].map(([x, y, rot, w, h], idx) => (
            <g key={`f-${idx}`} transform={`rotate(${rot} ${x + w / 2} ${y + h})`}>
              <rect x={x} y={y} width={w} height={h} rx="4" fill={`url(#cf-fry-${uid})`} />
              <rect x={x + 2.5} y={y + 3.5} width="3.5" height={h - 16} rx="1.7" fill="#FFF6BA" opacity="0.82" stroke="none" />
              <path
                d={`M${x + 1.5} ${y + 3.5} Q${x + w / 2} ${y + 1} ${x + w - 1.5} ${y + 3.5}`}
                fill="none"
                stroke="#B85D06"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>

        {/* Retro red & cream striped fry carton */}
        <path
          d="M26 70 Q50 86 80 86 Q110 86 134 70 L118 144 Q115 154 102 154 L58 154 Q45 154 42 144 Z"
          fill={`url(#cf-box-${uid})`}
        />
        <g clipPath={`url(#cf-clip-${uid})`}>
          <path d="M44 74 L58 78 L62 158 L48 158 Z" fill="#FFF6E0" opacity="0.9" />
          <path d="M98 78 L112 74 L106 158 L92 158 Z" fill="#FFF6E0" opacity="0.9" />
          <path d="M24 134 Q80 144 136 134 L136 160 L24 160 Z" fill="#1B36D6" />
        </g>
        <path
          d="M26 70 Q50 86 80 86 Q110 86 134 70 L118 144 Q115 154 102 154 L58 154 Q45 154 42 144 Z"
          fill="none"
          stroke="#59120D"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Yellow sticker badge with cute winking face */}
        <circle cx="80" cy="112" r="24" fill="#FFD426" stroke="#1B36D6" strokeWidth="3.2" />
        <ellipse cx="66" cy="116" rx="4.5" ry="2.8" fill="#FF7B73" opacity="0.8" />
        <ellipse cx="94" cy="116" rx="4.5" ry="2.8" fill="#FF7B73" opacity="0.8" />
        {/* Left shiny eye */}
        <circle cx="71" cy="109" r="3.6" fill="#1B2240" />
        <circle cx="72.2" cy="107.6" r="1.3" fill="#FFFFFF" />
        {/* Right happy wink */}
        <path d="M85 110 Q89.5 104 94 110" fill="none" stroke="#1B2240" strokeWidth="2.8" strokeLinecap="round" />
        {/* Big joyful grin */}
        <path d="M72 117 Q80 127 88 117" fill="#1B2240" stroke="#1B2240" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M76 121.5 Q80 124.5 84 121.5" fill="#FF6B6B" />

        {/* Sparkle accents */}
        <SparkleStar x={24} y={36} r={7} fill="#FFF7A8" stroke="#A66500" />
        <SparkleStar x={138} y={32} r={5.5} fill="#FFFFFF" stroke="#1B36D6" />
        <circle cx="136" cy="56" r="2.8" fill="#FFD426" stroke="#8F4C00" strokeWidth="1" />
      </svg>
    )
  }

  if (id === 'curly-fries') {
    return (
      <svg viewBox="0 0 160 165" className={`${className} drop-shadow-[0_10px_14px_rgba(32,18,6,0.34)]`}>
        <defs>
          <linearGradient id={`cu-cup-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#12279B" />
            <stop offset="40%" stopColor="#1B36D6" />
            <stop offset="78%" stopColor="#3552F0" />
            <stop offset="100%" stopColor="#0E1E78" />
          </linearGradient>
          <clipPath id={`cu-clip-${uid}`}>
            <path d="M27 72 Q80 90 133 72 L119 144 Q117 154 104 154 L56 154 Q43 154 41 144 Z" />
          </clipPath>
        </defs>

        {/* Bouncy "boing!" motion arcs */}
        <path d="M30 42 C24 34, 30 22, 40 20" fill="none" stroke="#FFF6B8" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
        <path d="M128 38 C136 30, 132 18, 122 16" fill="none" stroke="#FFF6B8" strokeWidth="3" strokeLinecap="round" opacity="0.85" />

        {/* Inside cup dark rim */}
        <ellipse cx="80" cy="70" rx="53" ry="15" fill="#0B1966" stroke="#0D195E" strokeWidth="2.8" />

        {/* Lush layered bouncy corkscrew curls */}
        {[
          { d: 'M40 74 C22 58, 52 46, 36 30 C26 20, 56 10, 62 28 C66 42, 46 46, 56 62', w: 12, main: '#D96412', hi: '#FFC46B' },
          { d: 'M118 74 C138 58, 108 46, 124 30 C134 20, 106 10, 98 28 C94 42, 114 48, 102 64', w: 12, main: '#E06B16', hi: '#FFCC73' },
          { d: 'M62 74 C44 52, 86 42, 66 20 C56 8, 92 4, 94 22 C96 36, 70 44, 82 62 C88 70, 74 74, 72 76', w: 13.5, main: '#F28A1B', hi: '#FFE08A' },
          { d: 'M94 76 C112 62, 74 52, 92 38 C104 28, 116 40, 106 54', w: 11.5, main: '#EB7919', hi: '#FFD678' },
          { d: 'M48 76 C40 60, 64 56, 58 42 C54 34, 72 32, 72 44', w: 11, main: '#F59922', hi: '#FFE89B' },
        ].map((curl, idx) => (
          <g key={idx}>
            <path d={curl.d} fill="none" stroke="#6E2804" strokeWidth={curl.w + 4.5} strokeLinecap="round" strokeLinejoin="round" />
            <path d={curl.d} fill="none" stroke={curl.main} strokeWidth={curl.w} strokeLinecap="round" strokeLinejoin="round" />
            <path d={curl.d} fill="none" stroke={curl.hi} strokeWidth={curl.w * 0.28} strokeLinecap="round" strokeLinejoin="round" opacity="0.82" />
          </g>
        ))}

        {/* Paprika seasoning specks */}
        {[
          [44, 34], [70, 22], [88, 18], [110, 32], [60, 50], [96, 48], [76, 38], [52, 62],
        ].map(([x, y], idx) => (
          <circle key={idx} cx={x} cy={y} r="1.6" fill="#9E2A0B" opacity="0.7" />
        ))}

        {/* Cobalt blue & sunny yellow wavy cup */}
        <path
          d="M27 72 Q80 90 133 72 L119 144 Q117 154 104 154 L56 154 Q43 154 41 144 Z"
          fill={`url(#cu-cup-${uid})`}
        />
        <g clipPath={`url(#cu-clip-${uid})`}>
          <path
            d="M20 90 Q35 80 50 90 T80 90 T110 90 T140 90 L140 100 Q125 90 110 100 T80 100 T50 100 T20 100 Z"
            fill="#FFD426"
          />
          <path d="M24 136 Q80 146 136 136 L136 160 L24 160 Z" fill="#FFD426" />
          <rect x="34" y="84" width="8" height="72" rx="4" fill="#FFFFFF" opacity="0.16" />
        </g>
        <path
          d="M27 72 Q80 90 133 72 L119 144 Q117 154 104 154 L56 154 Q43 154 41 144 Z"
          fill="none"
          stroke="#0D195E"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Cute dizzy-happy mascot face */}
        <ellipse cx="62" cy="123" rx="5.5" ry="3.4" fill="#FF8DA1" opacity="0.82" />
        <ellipse cx="98" cy="123" rx="5.5" ry="3.4" fill="#FF8DA1" opacity="0.82" />
        {/* Swirly-cute excited eyes */}
        <circle cx="67" cy="113" r="6" fill="#FFFFFF" stroke="#0D195E" strokeWidth="2.2" />
        <circle cx="68" cy="113" r="3" fill="#0D195E" />
        <circle cx="69" cy="111.5" r="1.2" fill="#FFFFFF" />

        <circle cx="93" cy="113" r="6" fill="#FFFFFF" stroke="#0D195E" strokeWidth="2.2" />
        <path d="M90.5 113 A2.6 2.6 0 1 1 95.5 113 A1.4 1.4 0 1 1 92.8 112.5" fill="none" stroke="#0D195E" strokeWidth="1.9" strokeLinecap="round" />

        {/* Little happy "ooh!" smile */}
        <path d="M74 123 Q80 131 86 123" fill="none" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
        {/* Cute curly hair-tuft sticker */}
        <SparkleStar x={135} y={48} r={6.5} fill="#FFD426" stroke="#8F4C00" />
        <SparkleStar x={24} y={54} r={5} fill="#FFFFFF" stroke="#1B36D6" />
        <circle cx="122" cy="16" r="2.6" fill="#FFE680" stroke="#A66500" strokeWidth="1" />
      </svg>
    )
  }

  // 'onion-rings' — Cheeky golden halo ring stack in a sunny yellow polka-dot tub!
  return (
    <svg viewBox="0 0 160 165" className={`${className} drop-shadow-[0_10px_14px_rgba(32,18,6,0.34)]`}>
      <defs>
        <linearGradient id={`or-tub-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E69E00" />
          <stop offset="38%" stopColor="#FFD426" />
          <stop offset="80%" stopColor="#FFE56B" />
          <stop offset="100%" stopColor="#D69000" />
        </linearGradient>
        <clipPath id={`or-clip-${uid}`}>
          <path d="M25 76 Q80 94 135 76 L120 144 Q117 154 104 154 L56 154 Q43 154 40 144 Z" />
        </clipPath>
      </defs>

      {/* Dark tub interior */}
      <ellipse cx="80" cy="74" rx="55" ry="15" fill="#9E5E00" stroke="#6E3D00" strokeWidth="2.8" />

      {/* Bouncy jumbled stack of puffy golden onion rings */}
      {[
        { cx: 56, cy: 62, rx: 28, ry: 12, rot: -16, fill: '#E3911B', sw: 9 },
        { cx: 104, cy: 62, rx: 28, ry: 12, rot: 14, fill: '#E99B20', sw: 9 },
        { cx: 79, cy: 50, rx: 32, ry: 13, rot: -5, fill: '#F4AB2A', sw: 9.5 },
        { cx: 83, cy: 32, rx: 30, ry: 12, rot: 9, fill: '#FFC23C', sw: 9.5 },
      ].map((r, idx) => (
        <g key={idx} transform={`rotate(${r.rot} ${r.cx} ${r.cy})`}>
          {/* Crispy dark outline */}
          <ellipse cx={r.cx} cy={r.cy + 2.5} rx={r.rx} ry={r.ry} fill="none" stroke="#6E3A06" strokeWidth={r.sw + 4} />
          <ellipse cx={r.cx} cy={r.cy} rx={r.rx} ry={r.ry} fill="none" stroke="#6E3A06" strokeWidth={r.sw + 4} />
          {/* Inner shadow */}
          <ellipse cx={r.cx} cy={r.cy + 2.5} rx={r.rx} ry={r.ry} fill="none" stroke="#B8640C" strokeWidth={r.sw} />
          {/* Puffy golden batter */}
          <ellipse cx={r.cx} cy={r.cy} rx={r.rx} ry={r.ry} fill="none" stroke={r.fill} strokeWidth={r.sw} />
          {/* Glossy crunchy highlight */}
          <ellipse cx={r.cx} cy={r.cy - 1} rx={r.rx} ry={r.ry} fill="none" stroke="#FFE99E" strokeWidth="2.5" strokeDasharray="34 90" strokeLinecap="round" opacity="0.88" />
        </g>
      ))}

      {/* Little jaunty "halo" mini-ring floating on top */}
      <g transform="rotate(-14 68 14)">
        <ellipse cx="68" cy="14" rx="18" ry="6.5" fill="none" stroke="#6E3A06" strokeWidth="8.5" />
        <ellipse cx="68" cy="14" rx="18" ry="6.5" fill="none" stroke="#FFD659" strokeWidth="5.2" />
        <ellipse cx="68" cy="13" rx="18" ry="6.5" fill="none" stroke="#FFF6BF" strokeWidth="1.8" strokeDasharray="18 50" strokeLinecap="round" />
      </g>

      {/* Crunchy batter crumb dots */}
      {[
        [44, 58], [68, 46], [96, 48], [116, 60], [74, 30], [98, 28],
      ].map(([x, y], idx) => (
        <circle key={idx} cx={x} cy={y} r="1.8" fill="#8C4306" opacity="0.55" />
      ))}

      {/* Sunny yellow tub with red wavy collar & cheerful polka dots */}
      <path
        d="M25 76 Q80 94 135 76 L120 144 Q117 154 104 154 L56 154 Q43 154 40 144 Z"
        fill={`url(#or-tub-${uid})`}
      />
      <g clipPath={`url(#or-clip-${uid})`}>
        <path
          d="M22 76 Q80 95 138 76 L138 92 Q122 102 108 93 Q94 86 80 95 Q66 102 52 93 Q38 86 22 94 Z"
          fill="#E03126"
        />
        <circle cx="42" cy="116" r="5.5" fill="#FFF6D6" opacity="0.85" />
        <circle cx="118" cy="114" r="5.5" fill="#FFF6D6" opacity="0.85" />
        <circle cx="52" cy="142" r="5" fill="#E03126" opacity="0.85" />
        <circle cx="108" cy="142" r="5" fill="#E03126" opacity="0.85" />
        <path d="M24 140 Q80 150 136 140 L136 160 L24 160 Z" fill="#E03126" />
      </g>
      <path
        d="M25 76 Q80 94 135 76 L120 144 Q117 154 104 154 L56 154 Q43 154 40 144 Z"
        fill="none"
        stroke="#6E3D00"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Cheeky cool-happy face with little wink & tongue */}
      <ellipse cx="60" cy="126" rx="5.5" ry="3.2" fill="#FF7B73" opacity="0.8" />
      <ellipse cx="100" cy="126" rx="5.5" ry="3.2" fill="#FF7B73" opacity="0.8" />
      {/* Bold cobalt rounded sunglasses-style happy eyes */}
      <path d="M58 117 Q66 109 74 117" fill="none" stroke="#1B36D6" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="94" cy="115" r="4.5" fill="#1B36D6" />
      <circle cx="95.4" cy="113.5" r="1.6" fill="#FFFFFF" />
      {/* Cheeky tongue-out grin */}
      <path d="M70 124 Q80 134 90 124 Z" fill="#1B2240" stroke="#1B2240" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M75 129 Q80 136 85 129 Q80 126.5 75 129 Z" fill="#FF6B6B" />

      {/* Celebratory sparkles */}
      <SparkleStar x={34} y={24} r={6} fill="#FFF7A8" stroke="#A66500" />
      <SparkleStar x={128} y={22} r={7.5} fill="#FFFFFF" stroke="#E03126" />
      <SparkleStar x={138} y={48} r={4.5} fill="#FFD426" stroke="#8F4C00" />
    </svg>
  )
}

export function SauceBottleSvg({ sauce, className = 'w-16 h-32' }) {
  return (
    <svg viewBox="0 0 80 150" className={`${className} drop-shadow-[0_10px_14px_rgba(20,10,4,0.38)]`}>
      <path d="M37 4 L43 4 L46 22 L34 22 Z" fill={sauce.capColor} stroke="rgba(0,0,0,0.08)" />
      <rect x="26" y="21" width="28" height="12" rx="4" fill={sauce.capColor} />
      <line x1="27" y1="27" x2="53" y2="27" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" />
      <path
        d="M26 33 C18 39, 16 48, 16 58 L16 134 C16 142, 24 146, 40 146 C56 146, 64 142, 64 134 L64 58 C64 48, 62 39, 54 33 Z"
        fill={sauce.bottleColor}
      />
      <path
        d="M48 33 C56 39, 58 48, 58 58 L58 134 C58 140, 52 145, 42 146 C54 146, 64 142, 64 134 L64 58 C64 48, 62 39, 54 33 Z"
        fill={sauce.bottleDark}
        opacity="0.55"
      />
      <rect x="22" y="48" width="5" height="86" rx="2.5" fill="#FFFFFF" opacity="0.28" />
      <rect x="21" y="64" width="38" height="58" rx="6" fill={sauce.labelBg} />
      <text
        x="40"
        y="83"
        textAnchor="middle"
        fill={sauce.labelText}
        fontSize="8.5"
        fontWeight="900"
        fontFamily="Fredoka, sans-serif"
      >
        BUN &amp;
      </text>
      <text
        x="40"
        y="93"
        textAnchor="middle"
        fill={sauce.labelText}
        fontSize="8.5"
        fontWeight="900"
        fontFamily="Fredoka, sans-serif"
      >
        DONE
      </text>
      <line x1="26" y1="99" x2="54" y2="99" stroke={sauce.labelText} strokeWidth="1.5" opacity="0.4" />
      <text
        x="40"
        y="112"
        textAnchor="middle"
        fill={sauce.labelText}
        fontSize="7"
        fontWeight="800"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {sauce.shortName.toUpperCase()}
      </text>
    </svg>
  )
}

export function GlovedHandSvg({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-[0_6px_10px_rgba(0,0,0,0.3)]`}>
      <path
        d="M22 10 C22 7, 27 7, 27 10 L27 26 L30 10 C30 7, 35 7, 35 10 L35 26 L38 12 C38 9, 43 9, 43 12 L42 29 L46 18 C47 15, 51 17, 50 20 L45 39 C43 47, 37 52, 29 52 C21 52, 16 47, 15 39 L12 28 C11 25, 16 23, 18 26 L22 32 Z"
        fill="#E53935"
        stroke="#8E1A17"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M21 50 L39 50 L41 58 L19 58 Z"
        fill="#C62828"
        stroke="#8E1A17"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M25 36 C28 38, 33 38, 36 36" stroke="#FF8A80" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
}

