# Background music

Drop your audio file here and name it exactly:

    wedding.mp3

That's it — no code changes needed. `MusicToggle` (in `src/components/MusicToggle.jsx`)
loads `/music/wedding.mp3` and plays/pauses it when the person taps the button in the
top-right corner. Until you add a real file, the button stays visible but simply won't
produce sound (this fails silently/gracefully, it won't throw an error in the UI).

Tips:
- Keep the file reasonably small (under ~5MB) so the site still loads quickly.
- Any royalty-free instrumental works well — nasheeds, soft strings, or sitar/qanun
  instrumentals all suit the theme.
- To use a different filename or format (e.g. `.ogg`), update `musicSrc` in
  `src/config/weddingConfig.js`.
