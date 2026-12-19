import { useEffect, useRef, useState } from 'react'
import { Music2, VolumeX } from 'lucide-react'
import weddingConfig from '../config/weddingConfig'

export default function MusicToggle() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const audio = new Audio(weddingConfig.musicSrc)
    audio.loop = true
    audio.volume = 0.45
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      if (playing) {
        audio.pause()
        setPlaying(false)
      } else {
        await audio.play()
        setPlaying(true)
        setFailed(false)
      }
    } catch (err) {
      // Likely missing/placeholder audio file — fail gracefully.
      setFailed(true)
      setPlaying(false)
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      aria-pressed={playing}
      title={failed ? 'Add /music/wedding.mp3 to enable music' : undefined}
      className="fixed right-4 top-4 z-50 flex items-center gap-2 rounded-full border border-gold/40 bg-ivory/80 px-3 py-2 text-emerald shadow-card backdrop-blur-md transition-all duration-300 hover:border-gold hover:shadow-gold sm:right-6 sm:top-6"
    >
      <span className={`relative flex h-4 w-4 items-center justify-center ${playing ? 'animate-glow' : ''}`}>
        {playing ? <Music2 className="h-4 w-4" strokeWidth={1.75} /> : <VolumeX className="h-4 w-4" strokeWidth={1.75} />}
      </span>
      <span className="hidden font-body text-xs uppercase tracking-[0.15em] sm:inline">Music</span>
    </button>
  )
}
