# Zainab & Sohaib — Wedding Invitation

A cinematic, multi-page Pakistani Muslim wedding invitation site built with
React, Vite, Tailwind CSS, Motion (Framer Motion) and Lucide icons.

## Quick start

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build a production version:

```bash
npm run build
npm run preview   # preview the production build locally
```

The production build is written to `dist/` — deploy that folder to any
static host (Vercel, Netlify, GitHub Pages, etc).

## Personalizing the site

**Everything you'll want to change lives in one file:**

```
src/config/weddingConfig.js
```

Edit names, the wedding date, and each event's date/time/venue/address/Google
Maps link there. No other file needs to change for basic personalization.

A few things to note:

- **Timezone**: keep the `+05:00` suffix on every date-time string
  (`weddingDateISO`, and each event's `isoDate`). It's what makes the live
  countdown and "Add to Calendar" links show the correct time for guests
  opening the site from any country, not just Pakistan.
- **Google Maps links**: replace each `mapsUrl` with a real Google Maps
  share link for that venue (open the location in Google Maps → Share →
  Copy link).
- **Background music**: drop an MP3 at `public/music/wedding.mp3` (see
  `public/music/README.md`). The music button works with or without a file
  — it just won't play sound until you add one.

## Project structure

```
src/
├── components/       Reusable UI: curtain animation, nav bar, music toggle,
│                      countdown, event cards, decorative motifs
├── pages/             The 7 steps of the invitation flow
├── config/
│   └── weddingConfig.js   ← edit this file to personalize
├── hooks/             Countdown timer + reduced-motion detection
├── utils/             Calendar link builder
├── App.jsx            Orchestrates page flow, navigation, transitions
└── index.css          Design tokens & global styles
```

## The invitation flow

1. **Welcome** — closed card → curtain opens → Bismillah & names reveal
2. **Date Reveal** — tap to reveal the wedding date with a shimmer animation
3. **Dua** — a blessing for the couple, Arabic + translation
4. **Mehndi**, **Barat**, **Walima** — one page per event, each with
   "Open Location" (Google Maps) and "Add to Calendar" buttons
5. **Venues** — a summary of all three events plus a live countdown

Navigation is via the Back/Continue buttons and progress dots at the bottom
of the screen (hidden on the very first page, to keep that moment cinematic).

## Accessibility & performance notes

- Respects `prefers-reduced-motion` throughout (curtain, transitions,
  particles all shorten or disable automatically).
- All interactive elements are real `<button>`/`<a>` elements with visible
  focus rings and `aria-label`s, so the whole flow is keyboard- and
  screen-reader-friendly.
- No horizontal scrolling at any breakpoint; mobile is the primary target.

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS 3](https://tailwindcss.com) — design tokens in
  `tailwind.config.js`
- [Motion](https://motion.dev) (the current name for Framer Motion) for
  animation
- [Lucide](https://lucide.dev) for icons
