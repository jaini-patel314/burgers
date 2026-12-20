import React from 'react'

export function BunAndDoneWordmark({ className = '', color = '#1B36D6', size = 'md' }) {
  const sizes = {
    sm: 'text-xl leading-[0.84]',
    md: 'text-2xl sm:text-3xl leading-[0.84]',
    lg: 'text-4xl sm:text-5xl leading-[0.82]',
  }

  return (
    <div
      className={`font-display font-bold tracking-tight uppercase select-none ${sizes[size]} ${className}`}
      style={{ color }}
    >
      <div className="flex items-center gap-1">
        <span>BUN</span>
        <span
          className="inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[0.58em] leading-none font-extrabold"
          style={{ backgroundColor: color, color: '#FFD426' }}
        >
          &amp;
        </span>
      </div>
      <div className="flex items-center">
        <span>D</span>
        <span className="inline-flex items-center justify-center relative mx-[0.04em]">
          <svg
            viewBox="0 0 26 26"
            className="w-[0.82em] h-[0.82em]"
            aria-hidden="true"
          >
            <circle cx="13" cy="13" r="11" fill={color} />
            <circle cx="13" cy="13" r="5" fill="#FFD426" />
          </svg>
        </span>
        <span>NE</span>
      </div>
    </div>
  )
}

export function BurgerIconDoodle({ className = 'w-7 h-7', color = '#1B36D6' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 21C8 13.5 15 9 24 9C33 9 40 13.5 40 21H8Z"
        stroke={color}
        strokeWidth="3.2"
        strokeLinejoin="round"
        fill="#FFD426"
      />
      <circle cx="18" cy="15" r="1.4" fill={color} />
      <circle cx="24" cy="13.5" r="1.4" fill={color} />
      <circle cx="30" cy="15" r="1.4" fill={color} />
      <path
        d="M6 25.5C9 23.5 12 27.5 15 25.5C18 23.5 21 27.5 24 25.5C27 23.5 30 27.5 33 25.5C36 23.5 39 27.5 42 25.5"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="7" y="29" width="34" height="5.5" rx="2.75" fill={color} />
      <path
        d="M9 36.5H39C39 40 36 42 32 42H16C12 42 9 40 9 36.5Z"
        stroke={color}
        strokeWidth="3.2"
        strokeLinejoin="round"
        fill="#FFD426"
      />
    </svg>
  )
}

