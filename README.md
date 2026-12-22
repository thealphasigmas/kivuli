<div align="center">

# KIVULI
### The Long Walk

A scroll-driven Serengeti story that opens into a five-day northern Tanzania safari concept.

**[Watch and explore ↗](https://thealphasigmas.github.io/kivuli/)** · [How to explore ↓](#how-to-explore) · [Project & AI notes ↗](Ai.md)

</div>

---

[![Kivuli opening chapter: two elephants cross the Serengeti at sunset](readme-media/the-long-walk.webp)](https://thealphasigmas.github.io/kivuli/)

## How to explore

| Experience | What to do |
|---|---|
| **The film** | Play the one-minute story, scroll it at your own pace, or scrub the timeline. |
| **Eight chapters** | Open **Chapters** to jump from First light to After dark, or open the destination sketch. |
| **Ambient score** | Use the sound toggle if you want audio. Browser autoplay restrictions can require a click first. |
| **Five-day safari** | Open **Plan a safari** to explore a sample Arusha round trip through Tarangire, the Serengeti and Ngorongoro. |
| **Take it with you** | Save the sample itinerary or personalise a trip brief using a month, party size and destination. The site creates a text download. |

> [!NOTE]
> Kivuli is an interactive design concept, not a booking engine or a live travel offer. The route is illustrative, timings are estimates, sightings are not guaranteed, and no reservation or payment is made.

## Behind the experience

- **Canvas 2D** draws the terrain, wildlife and transitions in real time; the film is not simply an embedded video.
- **HTML, CSS and vanilla JavaScript** drive the story controls, responsive layouts and itinerary dialogs.
- **Local media** includes WebP images and an optional MP3 soundtrack. The site is served as static files on GitHub Pages.

<details>
<summary><strong>Source map</strong></summary>

| File | Responsibility |
|---|---|
| [`index.html`](index.html) | Layout, dialog markup, assets and text-download handlers |
| [`story.js`](story.js) | Chapter timing, playback and scroll position |
| [`land.js`](land.js) | Perspective and landscape rendering |
| [`wild.js`](wild.js) and [`herd.js`](herd.js) | Wildlife and elephant animation |
| [`days.js`](days.js) | Five-day journey timeline and scene state |

</details>

## Run locally

```sh
git clone https://github.com/thealphasigmas/kivuli.git
cd kivuli
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). No build, package install or API key is required.
