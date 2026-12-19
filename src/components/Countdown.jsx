import { motion } from 'motion/react'
import weddingConfig from '../config/weddingConfig'
import useCountdown from '../hooks/useCountdown'
import { GoldDivider } from './Decorative'

function TimeBlock({ value, label, theme }) {
  const isDark = theme === 'dark'
  return (
    <div className="flex flex-col items-center">
      <div
        className={`relative flex h-16 w-16 items-center justify-center rounded-xl border shadow-sm sm:h-20 sm:w-20 ${
          isDark ? 'border-gold/40 bg-ivory/10' : 'border-gold/35 bg-ivory/80'
        }`}
      >
        <span
          className={`font-display text-2xl font-semibold sm:text-3xl ${isDark ? 'text-ivory' : 'text-[#3F3933]'}`}
        >
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span
        className={`mt-2 font-body text-[10px] uppercase tracking-[0.2em] sm:text-xs ${
          isDark ? 'text-ivory/60' : 'text-[#3F3933]/70'
        }`}
      >
        {label}
      </span>
    </div>
  )
}

export default function Countdown({ compact = false, theme = 'light' }) {
  const { days, hours, minutes, seconds, done } = useCountdown(weddingConfig.weddingDateISO)
  const isDark = theme === 'dark'

  if (done) {
    return (
      <div className="text-center">
        <p className={`font-display text-2xl sm:text-3xl ${isDark ? 'text-gold-light' : 'text-burgundy'}`}>
          The day has arrived! ❤️
        </p>
      </div>
    )
  }

  return (
    <div className={compact ? '' : 'mx-auto max-w-sm'}>
      {!compact && (
        <>
          <p
            className={`text-center font-body text-xs uppercase tracking-[0.3em] ${
              isDark ? 'text-gold-light' : 'text-gold-dark'
            }`}
          >
            The Big Day
          </p>
          <div className="my-3">
            <GoldDivider tone={isDark ? 'light' : 'gold'} />
          </div>
        </>
      )}
      <motion.div
        className="flex items-center justify-center gap-3 sm:gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <TimeBlock value={days} label="Days" theme={theme} />
        <TimeBlock value={hours} label="Hours" theme={theme} />
        <TimeBlock value={minutes} label="Minutes" theme={theme} />
        <TimeBlock value={seconds} label="Seconds" theme={theme} />
      </motion.div>
    </div>
  )
}
