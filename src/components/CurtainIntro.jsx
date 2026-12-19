import { motion } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion'
import { CrescentGlyph } from './Decorative'

// Renders two ornamental panels that part from the centre toward the
// left/right edges, like drawing back the cover of a wedding card.
// `open` controls the animation state; `children` is revealed underneath.
export default function CurtainIntro({ open, children }) {
  const reduced = useReducedMotion()
  const duration = reduced ? 0.4 : 1.5

  const panelBase =
    'absolute inset-y-0 w-1/2 bg-gradient-to-b from-cream via-parchment to-ivory pattern-geo'

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Revealed content sits beneath the curtains */}
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>

      {/* Left panel */}
      <motion.div
        className={`${panelBase} left-0 origin-left border-r border-gold/30`}
        initial={{ x: '0%' }}
        animate={{ x: open ? '-100%' : '0%' }}
        transition={{ duration, ease: [0.65, 0, 0.35, 1] }}
      >
        <PanelOrnament side="left" />
      </motion.div>

      {/* Right panel */}
      <motion.div
        className={`${panelBase} right-0 origin-right border-l border-gold/30`}
        initial={{ x: '0%' }}
        animate={{ x: open ? '100%' : '0%' }}
        transition={{ duration, ease: [0.65, 0, 0.35, 1] }}
      >
        <PanelOrnament side="right" />
      </motion.div>
    </div>
  )
}

function PanelOrnament({ side }) {
  const edgeClass = side === 'left' ? 'right-0 items-end pr-6 sm:pr-10' : 'left-0 items-start pl-6 sm:pl-10'
  return (
    <div className={`absolute inset-0 flex flex-col justify-center ${edgeClass}`}>
      <div className="flex flex-col items-center gap-4 opacity-90">
        <CrescentGlyph className="h-8 w-8 sm:h-10 sm:w-10" />
        <div className="h-24 w-px bg-gradient-to-b from-transparent via-gold/70 to-transparent sm:h-36" />
        <span className="font-script text-3xl text-gold sm:text-4xl">&</span>
        <div className="h-24 w-px bg-gradient-to-b from-transparent via-gold/70 to-transparent sm:h-36" />
      </div>
    </div>
  )
}
