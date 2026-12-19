import { motion } from 'motion/react'
import { GoldDivider } from '../components/Decorative'
import weddingConfig from '../config/weddingConfig'

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.35, delayChildren: 0.3 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Names({ revealed, showContinue, onContinue }) {
  return (
    <div className="flex w-full max-w-md flex-col items-center px-6 text-center text-ivory">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={revealed ? 'show' : 'hidden'}
        className="flex flex-col items-center"
      >
        <motion.p
          variants={itemVariants}
          className="font-arabic text-2xl text-gold-light sm:text-3xl"
          dir="rtl"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </motion.p>

        <motion.div variants={itemVariants} className="mt-8 flex flex-col items-center">
          <span className="font-display text-4xl font-medium tracking-wide text-[#3F3933] sm:text-5xl">
            {weddingConfig.groomFirstName}
          </span>
          <span className="my-1 font-script text-3xl text-gold sm:text-4xl">weds</span>
          <span className="font-display text-4xl font-medium tracking-wide text-[#3F3933] sm:text-5xl">
            {weddingConfig.brideFirstName}
          </span>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-6 w-40">
          <GoldDivider tone="light" />
        </motion.div>

        <motion.p variants={itemVariants} className="mt-4 font-body text-xs uppercase tracking-[0.35em] text-[#3F3933]">
          request the pleasure of your company
        </motion.p>
      </motion.div>

      {showContinue && (
        <motion.button
          type="button"
          onClick={onContinue}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 rounded-full border border-gold/60 bg-gold/10 px-8 py-3 font-body text-xs uppercase tracking-[0.25em] text-[#3F3933] backdrop-blur-sm transition-all duration-300 hover:bg-gold hover:text-emerald-deep active:scale-[0.97]"
        >
          Continue →
        </motion.button>
      )}
    </div>
  )
}
