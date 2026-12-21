# Project & AI notes · Kivuli

[Back to the README](README.md) · [Open the live experience](https://thealphasigmas.github.io/kivuli/)

## What this repository is

**Kivuli: The Long Walk** combines a cinematic short with an interactive sample itinerary. The film follows a mother elephant and calf through a dry-season landscape. The separate safari section illustrates a five-day northern Tanzania route, not a real-time operator offer.

## How the experience is built

1. [`index.html`](index.html) provides the canvas, chapter menu, playback timeline, audio element and itinerary dialogs.
2. [`story.js`](story.js) coordinates story beats, playback and scroll progress. The visitor can play, scrub or jump to a chapter.
3. [`land.js`](land.js), [`wild.js`](wild.js) and [`herd.js`](herd.js) draw the terrain and wildlife with Canvas 2D. Keep visual drawing separate from navigation state.
4. [`days.js`](days.js) manages the itinerary scenes. The itinerary and personalised trip brief are generated as text downloads in the browser; the form does not submit to a guide or collect payment.

## AI and media provenance

The site's animation, navigation and downloads run in the browser without an AI service. Procedural animation is not runtime generative AI. The repository bundles WebP imagery and an MP3 soundtrack; do not infer the particular tool, author or commercial rights for those assets without a source record.

## When editing

- Check that scrolling, scrubbing and chapter selection agree about the currently visible scene.
- Test play/pause, sound opt-in and reduced-motion behaviour on desktop and a narrow viewport.
- Open the itinerary, move between days and check both text downloads with sample values.
- Keep the trip copy illustrative and do not imply booking, verified travel times, or guaranteed sightings.
