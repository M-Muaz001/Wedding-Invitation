import { motion } from 'motion/react'
import Countdown from '../components/Countdown'
import { CrescentGlyph, FloatingParticles, GoldDivider } from '../components/Decorative'
import EventCard from '../components/EventCard'
import weddingConfig from '../config/weddingConfig'

const cardOrder = [
  { key: 'mehndi', accent: 'burgundy' },
  { key: 'barat', accent: 'gold' },
  { key: 'walima', accent: 'emerald' },
]

export default function Location() {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-b from-cream to-ivory px-6 pb-32 pt-16 sm:pb-24">
      <FloatingParticles count={10} variant="emerald" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-md text-center"
      >
        <CrescentGlyph className="mx-auto h-8 w-8 opacity-90" />
        <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-emerald sm:text-4xl">
          We Can&rsquo;t Wait to
          <br /> Celebrate With You
        </h2>
        <div className="mx-auto my-6 w-20">
          <GoldDivider />
        </div>
        <p className="font-body text-sm text-ink/60">
          Every detail for {weddingConfig.groomFirstName} &amp; {weddingConfig.brideFirstName}&rsquo;s celebrations,
          all in one place.
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto mt-12 flex max-w-md flex-col gap-6">
        {cardOrder.map(({ key, accent }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <EventCard event={weddingConfig.events[key]} accent={accent} theme="light" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto mt-16 max-w-md rounded-3xl border border-gold/25 bg-ivory/80 px-6 py-9 shadow-gold pattern-geo sm:px-10"
      >
        <Countdown theme="light" />
      </motion.div>

      <p className="relative z-10 mx-auto mt-12 max-w-xs text-center font-script text-3xl text-gold-dark sm:text-4xl">
        With love, {weddingConfig.groomFirstName} &amp; {weddingConfig.brideFirstName}
      </p>
    </div>
  )
}
