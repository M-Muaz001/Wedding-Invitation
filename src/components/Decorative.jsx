import { motion } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion'

// Soft ambient particles (light motes / petals) drifting in the background.
export function FloatingParticles({ count = 16, variant = 'gold' }) {
  const reduced = useReducedMotion()
  if (reduced) return null

  const items = Array.from({ length: count })
  const palette = variant === 'gold' ? '#E4C98E' : '#C9A66B'

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((_, i) => {
        const size = 3 + Math.random() * 5
        const left = Math.random() * 100
        const delay = Math.random() * 8
        const duration = 10 + Math.random() * 10
        return (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              bottom: '-5%',
              width: size,
              height: size,
              backgroundColor: palette,
              opacity: 0.35,
              filter: 'blur(0.5px)',
            }}
            animate={{
              y: ['0%', '-120vh'],
              x: [0, i % 2 === 0 ? 18 : -18, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )
      })}
    </div>
  )
}

// Thin gold corner ornaments framing a card / section.
export function CornerFrame({ className = '' }) {
  return (
    <div className={`frame-corners pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <span className="corner-tl" />
      <span className="corner-tr" />
      <span className="corner-bl" />
      <span className="corner-br" />
    </div>
  )
}

// Divider with a small flourish glyph in the middle. Works on any
// background since it's built from flex lines rather than a CSS trick.
export function GoldDivider({ className = '', tone = 'gold' }) {
  const lineColor = tone === 'light' ? 'via-ivory/60' : 'via-gold/80'
  const glyphColor = tone === 'light' ? 'text-ivory/80' : 'text-gold'
  return (
    <div className={`flex w-full items-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 bg-gradient-to-r from-transparent ${lineColor} to-transparent`} />
      <span className={`font-display text-sm leading-none ${glyphColor}`}>❦</span>
      <span className={`h-px flex-1 bg-gradient-to-r from-transparent ${lineColor} to-transparent`} />
    </div>
  )
}

// Signature arch motif — echoes Mughal / Pakistani wedding-card archways.
// Used as a repeated framing device across the site.
export function ArchOutline({ className = '', strokeOpacity = 0.5 }) {
  return (
    <svg
      viewBox="0 0 200 240"
      className={className}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M4 236V90C4 44 45 4 100 4C155 4 196 44 196 90V236"
        stroke="#C9A66B"
        strokeOpacity={strokeOpacity}
        strokeWidth="1.5"
      />
      <path
        d="M20 236V92C20 54 55 20 100 20C145 20 180 54 180 92V236"
        stroke="#C9A66B"
        strokeOpacity={strokeOpacity * 0.6}
        strokeWidth="1"
      />
    </svg>
  )
}

// Small animated crescent + star, used sparingly as an Islamic accent.
export function CrescentGlyph({ className = '' }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <path
        d="M36 8C24 10 16 21 16 33C16 45 26 55 38 55C44 55 49 53 53 49C48 51 42 51 37 48C27 42 24 28 30 18C32 14 34 11 36 8Z"
        fill="#C9A66B"
        fillOpacity="0.8"
      />
      <circle cx="46" cy="16" r="2.4" fill="#C9A66B" fillOpacity="0.8" />
    </svg>
  )
}
