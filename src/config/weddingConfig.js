// ─────────────────────────────────────────────────────────────────────────
// WEDDING CONFIGURATION
// This is the ONLY place you should need to edit to personalize the site.
// Update names, dates, times, venues, addresses and Google Maps links here.
// ─────────────────────────────────────────────────────────────────────────

const weddingConfig = {
  brideName: 'Zainab Safdar Khakhwani',
  brideFirstName: 'Zainab',
  groomName: 'Mohammad Sohaib',
  groomFirstName: 'Sohaib',

  // ISO 8601 date-time string used for the live countdown & calendar links.
  // Format: 'YYYY-MM-DDTHH:mm:ss+05:00' — keep the +05:00 (Pakistan Standard
  // Time) suffix so the countdown and calendar times are correct no matter
  // what timezone a guest is viewing the site from.
  weddingDateISO: '2027-01-11T18:00:00+05:00',
  weddingDateDisplay: 'Monday, 11 January 2027',
  weddingDateNumeric: '11 • 01 • 2027',

  // Optional background music. Replace this file at the same path to change
  // the track — no code changes required.
  musicSrc: '/music/wedding.mp3',

  events: {
    mehndi: {
      name: 'Mehndi',
      tagline: 'An evening of colour, dholki beats and henna traditions',
      date: '9 January 2027',
      day: 'Saturday',
      time: '7:00 PM Onwards',
      venue: 'Lahore',
      address: 'House 1071, Block-A, LDA-Avenue 1',
      mapsUrl: 'https://maps.app.goo.gl/15oNhvny6J5qXmRz6?g_st=iw',
      isoDate: '2027-01-09T18:00:00+05:00',
    },
    barat: {
      name: 'Barat',
      tagline: 'The wedding ceremony uniting two families',
      date: '10 January 2027',
      day: 'Sunday',
      time: '11:00 AM Onwards',
      venue: 'Defence Orchard, DHA',
      address: 'Defence Orchard, DHA, Multan, Punjab, Pakistan',
      mapsUrl: 'https://maps.google.com/?q=Defence+Orchard+DHA+Multan',
      isoDate: '2027-01-10T15:00:00+05:00',
    },
    walima: {
      name: 'Walima',
      tagline: 'A reception to celebrate the newlyweds',
      date: '11 January 2027',
      day: 'Monday',
      time: '6:00 PM Onwards',
      venue: 'Aureum Marquee',
      address: 'Aureum Marquee, Near Beacon House University, Near Adda Plot, Lahore',
      mapsUrl: 'https://maps.app.goo.gl/8sqJLzhiDS8W1raj9?g_st=iw',
      isoDate: '2027-01-11T19:00:00+05:00',
    },
  },
}

export default weddingConfig
