import { motion } from 'motion/react'
import { CrescentGlyph, GoldDivider } from '../components/Decorative'

export default function Dua({ onNext }) {
  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-cream via-parchment to-ivory px-6 pt-16 pb-32">
      {/* Ambient glow behind the dua card */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
        animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.08, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg text-center"
      >
        <CrescentGlyph className="mx-auto h-8 w-8 opacity-90" />
        <h2 className="mt-4 font-display text-3xl font-medium text-[#3F3933] sm:text-4xl">A Dua for the Couple</h2>
        <div className="mx-auto my-6 w-20">
          <GoldDivider tone="light" />
        </div>

        <div className="rounded-3xl border border-gold/25 bg-ivory/80 px-6 py-9 shadow-gold backdrop-blur-sm sm:px-10 sm:py-12">
          <p dir="rtl" className="font-arabic text-2xl leading-loose text-[#3F3933] sm:text-3xl">
            رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا
          </p>
          <p className="mt-5 font-body text-sm italic leading-relaxed text-[#3F3933]/75 sm:text-base">
            "Our Lord, bless us with life partners and children who bring comfort to our eyes,
            and make us an example for those who are mindful of You."
          </p>
          <p className="mt-1 font-body text-[11px] uppercase tracking-[0.2em] text-[#3F3933]/70">— Surah Al-Furqan, 25:74</p>

          <div className="my-7 flex justify-center">
            <div className="w-16">
              <GoldDivider tone="light" />
            </div>
          </div>

          <p dir="rtl" className="font-arabic text-2xl leading-loose text-[#3F3933] sm:text-3xl">
            وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
          </p>
          <p className="mt-5 font-body text-sm italic leading-relaxed text-[#3F3933]/75 sm:text-base">
            "And He placed between you love and mercy."
          </p>
          <p className="mt-1 font-body text-[11px] uppercase tracking-[0.2em] text-[#3F3933]/70">— Surah Ar-Rum, 30:21</p>
        </div>

        <p className="mt-8 font-display text-lg italic text-[#3F3933]/85 sm:text-xl">
          May Allah bless their journey together with love, mercy and barakah. Ameen.
        </p>

        <motion.button
          type="button"
          onClick={onNext}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-9 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.25em] text-emerald-deep shadow-gold transition-colors duration-300 hover:bg-gold-light"
        >
          View Events →
        </motion.button>
      </motion.div>
    </div>
  )
}
