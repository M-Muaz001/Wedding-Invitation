import { CalendarPlus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { ArchOutline, FloatingParticles, GoldDivider } from '../components/Decorative'
import Firecrackers from '../components/Firecrackers'
import weddingConfig from '../config/weddingConfig'
import { addToCalendar } from '../utils/calendar'

export default function DateReveal({ onNext, onBack }) {
  const [revealed, setRevealed] = useState(false)

  const handleSaveDate = () => {
    addToCalendar({
      title: `Wedding of ${weddingConfig.brideFirstName} & ${weddingConfig.groomFirstName}`,
      description: 'Save the date for our wedding celebrations.',
      location: weddingConfig.events.barat.address,
      startISO: weddingConfig.weddingDateISO,
      endHours: 5,
    })
  }

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-cream px-6 py-16 pb-32">
      <FloatingParticles count={10} variant="emerald" />
      <ArchOutline className="pointer-events-none absolute -top-6 left-1/2 h-56 w-36 -translate-x-1/2 opacity-[0.12] sm:h-72 sm:w-48" strokeOpacity={0.6} />

      <div className="relative z-10 w-full max-w-md text-center">
        <p className="font-body text-xs uppercase tracking-[0.4em] text-gold-dark">Mark Your Calendar</p>
        <h2 className="mt-4 font-display text-4xl font-medium text-gold sm:text-5xl">A New Beginning</h2>

        <div className="mx-auto my-6 w-24">
          <GoldDivider />
        </div>

        <p className="mx-auto max-w-xs font-body text-sm leading-relaxed text-ink/70 sm:text-base">
          Two hearts, one journey. We would be honoured to have you with us as we begin our forever.
        </p>

        <div className="mt-10 flex min-h-[9rem] flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.button
                key="reveal-btn"
                type="button"
                onClick={() => setRevealed(true)}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-gold bg-transparent px-9 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark shadow-sm transition-all duration-300 hover:bg-gold hover:text-ivory"
              >
                Reveal the Date
              </motion.button>
            ) : (
              <motion.div
                key="date-reveal"
                initial={{ opacity: 0, scale: 0.85, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center"
              >
                <Firecrackers />

                <motion.p
                  initial={{ scale: 0.9 }}
                  animate={{ scale: [0.9, 1.08, 1] }}
                  transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
                  className="shimmer-text animate-shimmer font-display text-2xl font-semibold sm:text-3xl"
                >
                  {weddingConfig.weddingDateDisplay}
                </motion.p>
                <motion.p
                  initial={{ scale: 0.85 }}
                  animate={{ scale: [0.85, 1.12, 1] }}
                  transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                  className="mt-2 font-display text-4xl tracking-[0.15em] text-burgundy sm:text-5xl"
                >
                  {weddingConfig.weddingDateNumeric}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="mt-6 flex flex-col items-center gap-3"
                >
                  <p className="font-body text-xs uppercase tracking-[0.3em] text-[#3F3933]">Save the Date</p>
                  <button
                    type="button"
                    onClick={handleSaveDate}
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 font-body text-xs font-medium uppercase tracking-[0.15em] text-ivory transition-all duration-300 hover:bg-gold-light active:scale-[0.97]"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" strokeWidth={2} />
                    Add to Calendar
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {revealed && (
          <motion.button
            type="button"
            onClick={onNext}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-8 font-body text-sm uppercase tracking-[0.2em] text-emerald underline decoration-gold/50 underline-offset-8 transition-colors hover:text-gold-dark"
          >
            Continue →
          </motion.button>
        )}
      </div>
    </div>
  )
}
