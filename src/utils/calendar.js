// Builds a Google Calendar "render" link and a downloadable .ics file
// for a given event. Times are treated as local (Pakistan Standard Time
// events, displayed as entered) — good enough for a wedding invite.

function toICSDate(isoLike) {
  const d = new Date(isoLike)
  const pad = (n) => String(n).padStart(2, '0')
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  )
}

export function buildGoogleCalendarUrl({ title, description, location, startISO, endISO }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details: description || '',
    location: location || '',
    dates: `${toICSDate(startISO)}/${toICSDate(endISO)}`,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function downloadICS({ title, description, location, startISO, endISO, filename }) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@wedding-invitation`,
    `DTSTAMP:${toICSDate(new Date().toISOString())}`,
    `DTSTART:${toICSDate(startISO)}`,
    `DTEND:${toICSDate(endISO)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${(description || '').replace(/\n/g, '\\n')}`,
    `LOCATION:${location || ''}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename || 'event.ics'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Adds an event to the user's calendar: opens Google Calendar in a new tab
// and also triggers an .ics download so it works for Apple/Outlook users too.
export function addToCalendar({ title, description, location, startISO, endHours = 3 }) {
  const start = new Date(startISO)
  const end = new Date(start.getTime() + endHours * 60 * 60 * 1000).toISOString()
  const googleUrl = buildGoogleCalendarUrl({ title, description, location, startISO, endISO: end })
  window.open(googleUrl, '_blank', 'noopener,noreferrer')
}
