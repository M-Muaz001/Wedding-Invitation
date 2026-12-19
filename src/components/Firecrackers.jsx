import { motion } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion'

const COLORS = ['#C9A66B', '#E4C98E', '#FFF6DE', '#5E1B26', '#0E3D2E']

// A single spark: shoots outward along `angle`, then gravity pulls it down
// as it fades — mimics a real firecracker spark rather than a flat dot burst.
function Spark({ angle, distance, size, color, delay, duration }) {
  const rad = (angle * Math.PI) / 180
  const x = Math.cos(rad) * distance
  const yOut = Math.sin(rad) * distance
  const yFall = yOut + distance * 0.55 // gravity drop after the initial burst

  return (
    <motion.span
      className="absolute left-1/2 top-1/2 rounded-full"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        backgroundColor: color,
        boxShadow: `0 0 ${size * 1.5}px ${color}`,
      }}
      initial={{ x: 0, y: 0, opacity: 1, scale: 0.3 }}
      animate={{
        x: [0, x, x],
        y: [0, yOut, yFall],
        opacity: [1, 1, 0],
        scale: [0.3, 1, 0.5],
      }}
      transition={{
        duration,
        delay,
        times: [0, 0.4, 1],
        ease: ['easeOut', 'easeIn'],
      }}
    />
  )
}

// One "pop": a bright flash plus a ring of sparks radiating from a point.
function Pop({ originX, originY, delay = 0, sparkCount = 16, spread = 90, scale = 1 }) {
  const sparks = Array.from({ length: sparkCount }).map((_, i) => {
    const angle = (360 / sparkCount) * i + (Math.random() * 14 - 7)
    const distance = spread * (0.65 + Math.random() * 0.5) * scale
    const size = (2.5 + Math.random() * 3) * scale
    const color = COLORS[Math.floor(Math.random() * COLORS.length)]
    const duration = 0.85 + Math.random() * 0.45
    return { angle, distance, size, color, duration, key: i }
  })

  return (
    <div className="absolute" style={{ left: `${originX}%`, top: `${originY}%` }}>
      <motion.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light"
        initial={{ opacity: 0.9, scale: 0 }}
        animate={{ opacity: 0, scale: 6 * scale }}
        transition={{ duration: 0.5, delay, ease: 'easeOut' }}
        style={{ width: 10, height: 10 }}
      />
      {sparks.map((s) => (
        <Spark key={s.key} {...s} delay={delay} />
      ))}
    </div>
  )
}

// Several pops fired in a quick staggered sequence, like a string of
// firecrackers going off. Drop this anywhere as an absolutely-positioned
// overlay — it plays once on mount and needs no interaction.
export default function Firecrackers({ className = '' }) {
  const reduced = useReducedMotion()
  if (reduced) return null

  const pops = [
    { originX: 50, originY: 45, delay: 0, sparkCount: 24, spread: 110, scale: 1.1 },
    { originX: 22, originY: 30, delay: 0.15, sparkCount: 14, spread: 70, scale: 0.8 },
    { originX: 78, originY: 30, delay: 0.15, sparkCount: 14, spread: 70, scale: 0.8 },
    { originX: 32, originY: 65, delay: 0.32, sparkCount: 12, spread: 60, scale: 0.7 },
    { originX: 68, originY: 65, delay: 0.32, sparkCount: 12, spread: 60, scale: 0.7 },
  ]

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-visible ${className}`} aria-hidden="true">
      {pops.map((p, i) => (
        <Pop key={i} {...p} />
      ))}
    </div>
  )
}
