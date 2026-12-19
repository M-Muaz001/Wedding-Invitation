import { CalendarPlus, Clock3, MapPin } from 'lucide-react'
import weddingConfig from '../config/weddingConfig'
import { addToCalendar } from '../utils/calendar'

// theme: 'light' (ivory card, for light-background pages) or
//        'dark' (translucent card, for deep-emerald pages like Barat)
// accent: 'emerald' | 'burgundy' | 'gold' — controls headline/icon color
export default function EventCard({ event, accent = 'emerald', theme = 'light', compact = false }) {
  const isDark = theme === 'dark'

  const accentText =
    accent === 'burgundy'
      ? 'text-burgundy'
      : accent === 'gold'
      ? isDark
        ? 'text-gold-dark'
        : 'text-gold-dark'
      : 'text-emerald'

  const cardBg = isDark ? 'bg-ivory/[0.06] border-gold/25' : 'bg-ivory/70'
  const accentBorder = isDark ? 'border-gold/35' : accent === 'burgundy' ? 'border-burgundy/25' : 'border-emerald/20'
  const headingColor = isDark ? 'text-emerald-deep' : accentText
  const bodyColor = isDark ? 'text-emerald-deep/80' : 'text-ink/80'
  const taglineColor = isDark ? 'text-emerald-deep/70' : 'text-ink/60'
  const venueColor = isDark ? 'text-emerald-deep' : 'text-ink'
  const addressColor = isDark ? 'text-emerald-deep/75' : 'text-ink/60'
  const mapsBtnText = isDark ? 'text-emerald-deep' : accentText
  const mapsBtnHover = isDark ? 'hover:bg-emerald hover:text-ivory' : 'hover:bg-emerald hover:text-ivory'

  const handleCalendar = () => {
    addToCalendar({
      title: `${event.name} — ${weddingConfig.brideFirstName} & ${weddingConfig.groomFirstName}`,
      description: event.tagline || `Join us for the ${event.name}.`,
      location: event.address,
      startISO: event.isoDate,
      endHours: 4,
    })
  }

  const handleMaps = () => {
    window.open(event.mapsUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${cardBg} p-5 shadow-card backdrop-blur-sm sm:p-6 ${
        compact ? '' : 'w-full'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={`font-display text-2xl font-semibold ${headingColor} sm:text-3xl`}>{event.name}</h3>
          {event.tagline && <p className={`mt-1 font-body text-sm italic ${taglineColor}`}>{event.tagline}</p>}
        </div>
      </div>

      <div className={`mt-4 space-y-2 font-body text-sm ${bodyColor} sm:text-[15px]`}>
        <div className="flex items-center gap-2.5">
          <Clock3 className={`h-4 w-4 shrink-0 ${accentText}`} strokeWidth={1.75} />
          <span>
            {event.day}, {event.date} &middot; {event.time}
          </span>
        </div>
        <div className="flex items-start gap-2.5">
          <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`} strokeWidth={1.75} />
          <span>
            <span className={`font-medium ${venueColor}`}>{event.venue}</span>
            <br />
            <span className={addressColor}>{event.address}</span>
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={handleMaps}
          className={`flex flex-1 items-center justify-center gap-2 rounded-full border ${accentBorder} bg-transparent px-4 py-2.5 font-body text-xs font-medium uppercase tracking-[0.12em] ${mapsBtnText} transition-all duration-300 ${mapsBtnHover} active:scale-[0.98]`}
        >
          <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
          Open Location
        </button>
        <button
          type="button"
          onClick={handleCalendar}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 font-body text-xs font-medium uppercase tracking-[0.12em] text-ivory transition-all duration-300 hover:bg-gold-dark active:scale-[0.98]"
        >
          <CalendarPlus className="h-3.5 w-3.5" strokeWidth={2} />
          Add to Calendar
        </button>
      </div>
    </div>
  )
}
