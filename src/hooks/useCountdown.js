import { useEffect, useState } from 'react'

function getTimeRemaining(targetISO) {
  const total = new Date(targetISO).getTime() - Date.now()
  if (total <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0, done: true }
  }
  const days = Math.floor(total / (1000 * 60 * 60 * 24))
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((total / 1000 / 60) % 60)
  const seconds = Math.floor((total / 1000) % 60)
  return { total, days, hours, minutes, seconds, done: false }
}

export default function useCountdown(targetISO) {
  const [time, setTime] = useState(() => getTimeRemaining(targetISO))

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTimeRemaining(targetISO))
    }, 1000)
    return () => clearInterval(timer)
  }, [targetISO])

  return time
}
