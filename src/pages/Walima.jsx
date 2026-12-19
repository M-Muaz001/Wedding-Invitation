import { motion } from 'motion/react'
import { UtensilsCrossed } from 'lucide-react'
import EventCard from '../components/EventCard'
import { GoldDivider, FloatingParticles, ArchOutline } from '../components/Decorative'
import weddingConfig from '../config/weddingConfig'

export default function Walima({ onNext }) {
  const event = weddingConfig.events.walima

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-ivory via-parchment to-cream px-6 pt-16 pb-32">
      <FloatingParticles count={10} variant="gold" />
      <ArchOutline className="pointer-events-none absolute -right-16 bottom-0 h-72 w-48 opacity-[0.12]" strokeOpacity={0.6} />
      <ArchOutline className="pointer-events-none absolute -left-16 bottom-0 h-72 w-48 scale-x-[-1] opacity-[0.12]" strokeOpacity={0.6} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md text-center"
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
          <UtensilsCrossed className="h-7 w-7 text-gold-dark" strokeWidth={1.5} />
        </div>

        <p className="font-body text-xs uppercase tracking-[0.4em] text-gold-dark/80">Event Three</p>
        <h2 className="mt-3 font-display text-4xl font-medium text-emerald sm:text-5xl">Walima</h2>
        <div className="mx-auto my-5 w-20">
          <GoldDivider />
        </div>
        <p className="mx-auto max-w-xs font-body text-sm text-ink/60">{event.tagline}</p>

        <div className="mt-8">
          <EventCard event={event} accent="emerald" theme="light" />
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
