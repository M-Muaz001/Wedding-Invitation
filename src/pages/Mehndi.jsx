import { motion } from 'motion/react'
import { Sparkles } from 'lucide-react'
import EventCard from '../components/EventCard'
import { GoldDivider, FloatingParticles } from '../components/Decorative'
import weddingConfig from '../config/weddingConfig'

export default function Mehndi({ onNext }) {
  const event = weddingConfig.events.mehndi

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-cream to-parchment px-6 pt-16 pb-32">
      <FloatingParticles count={8} variant="gold" />

      {/* Mehndi-inspired paisley motif */}
      <svg
        className="pointer-events-none absolute -left-16 top-10 h-56 w-56 opacity-[0.15] sm:h-72 sm:w-72"
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        <path
          d="M100 20C60 20 40 60 55 95C65 118 95 118 100 100C105 82 85 75 75 90C65 105 85 130 110 120C145 106 150 60 120 35C112 28 106 23 100 20Z"
          fill="none"
          stroke="#5E1B26"
          strokeWidth="2"
        />
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md text-center"
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-burgundy/25 bg-burgundy/5">
          <Sparkles className="h-7 w-7 text-burgundy" strokeWidth={1.5} />
        </div>

        <p className="font-body text-xs uppercase tracking-[0.4em] text-burgundy/70">Event One</p>
        <h2 className="mt-3 font-display text-4xl font-medium text-burgundy sm:text-5xl">Mehndi</h2>
        <div className="mx-auto my-5 w-20">
          <GoldDivider />
        </div>
        <p className="mx-auto max-w-xs font-body text-sm text-ink/60">{event.tagline}</p>

        <div className="mt-8">
          <EventCard event={event} accent="burgundy" />
        </div>

        <motion.button
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-8 font-body text-sm uppercase tracking-[0.2em] text-emerald underline decoration-gold/50 underline-offset-8 transition-colors hover:text-gold-dark"
        >
          Continue →
        </motion.button>
      </motion.div>
    </div>
  )
}
