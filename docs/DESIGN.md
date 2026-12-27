# Design notes: motion

Added December 2026. Presentation only: no change to content, sources, scoring or URLs.
Files: `src/styles/motion.css`, `src/scripts/motion.ts` (both loaded by `Base.astro`).

## The look
- "Living ledger": a slow drifting wash and ruled lines behind the hero, headline rising word by word, stat tiles popping in with counting numbers.
- Sections and cards rise as they scroll into view; timelines, bars, table rows and heat cells draw in.
- Reading-progress line under the header, cross-fade between pages, gentle card lift on hover.

## Rules
- **Neutral:** only the site accent and greys. Never animate one party differently from another, and keep party palette slots as they are.
- **Light:** animate only transform and opacity. No animation library, no third-party requests (CSP is `'self'`).
- **Reduced motion:** every animation sits inside `prefers-reduced-motion: no-preference`; the script exits early.
- **Never hide content without a way back:** the script hides only elements below the first screen; without JavaScript everything is visible.
- **Numbers stay exact:** counters end on the server-rendered text.

## Sister site
The home page has a button and the footer a link to https://punjabreview.pages.dev/.
