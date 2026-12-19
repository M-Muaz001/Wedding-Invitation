import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import CurtainIntro from '../components/CurtainIntro'
import { ArchOutline, CornerFrame, CrescentGlyph, FloatingParticles, GoldDivider } from '../components/Decorative'
import weddingConfig from '../config/weddingConfig'
import useReducedMotion from '../hooks/useReducedMotion'
import Names from './Names'

export default function Welcome({ onNext }) {
  // stage: 'closed' -> 'opening' -> 'revealed'
  const [stage, setStage] = useState('closed')
  const reduced = useReducedMotion()

  const handleOpen = () => {
    setStage('opening')
    // Names content becomes visible ~0.5s into the curtain animation,
    // and the Continue button appears once the full sequence has settled.
    window.setTimeout(() => setStage('revealed'), reduced ? 700 : 2600)
  }

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-cream via-parchment to-ivory">
      <FloatingParticles count={18} variant="gold" />

      <AnimatePresence mode="wait">
        {stage === 'closed' ? (
          <motion.div
            key="closed-card"
            className="absolute inset-0 flex items-center justify-center px-6"
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-sm rounded-[2rem] border border-gold/40 bg-[#E8DED0] px-8 py-12 text-center shadow-gold pattern-geo-dark backdrop-blur-sm sm:max-w-md sm:px-12 sm:py-16"
            >
              <CornerFrame />

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto mb-6 flex justify-center"
              >
                <CrescentGlyph className="h-9 w-9 opacity-90" />
              </motion.div>

              <p className="font-body text-[11px] uppercase tracking-[0.4em] text-[#3F3933]">
                Mendi &middot; Barat &middot; Walima
              </p>

              <h1 className="mt-5 font-display text-3xl font-medium leading-tight text-[#3F3933] sm:text-4xl">
                You Are Cordially
                <br /> Invited
              </h1>

              <div className="my-6 flex justify-center">
                <div className="w-24">
                  <GoldDivider tone="light" />
                </div>
              </div>

              <p className="font-body text-sm leading-relaxed text-[#3F3933]">
                {weddingConfig.groomFirstName} &amp; {weddingConfig.brideFirstName} joyfully invite you
                to witness the beginning of their new life together.
              </p>

              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-9 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.25em] text-emerald-deep shadow-gold transition-colors duration-300 hover:bg-gold-light"
              >
                Open Invitation
              </motion.button>
            </motion.div>

            {/* Ambient arch silhouettes */}
            <ArchOutline className="pointer-events-none absolute -left-10 bottom-0 h-64 w-40 opacity-20 sm:h-80 sm:w-52" strokeOpacity={0.4} />
            <ArchOutline className="pointer-events-none absolute -right-10 bottom-0 h-64 w-40 scale-x-[-1] opacity-20 sm:h-80 sm:w-52" strokeOpacity={0.4} />
          </motion.div>
        ) : (
          <motion.div key="curtain-stage" className="absolute inset-0" initial={{ opacity: 1 }}>
            <CurtainIntro open={stage === 'opening' || stage === 'revealed'}>
              <Names revealed={stage === 'revealed' || stage === 'opening'} showContinue={stage === 'revealed'} onContinue={onNext} />
            </CurtainIntro>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
