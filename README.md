<div align="center">

**THE SIGMAS · INTERACTIVE STORYTELLING**

# KIVULI
### The Long Walk

A cinematic, scroll-driven Serengeti story that opens into a five-day northern Tanzania safari concept.

<a href="https://thealphasigmas.github.io/kivuli/"><img src="./readme-media/studio/launch.svg" alt="Watch and explore" width="190" height="42"></a> &nbsp; <a href="#how-to-explore"><img src="./readme-media/studio/guide.svg" alt="How to explore" width="178" height="42"></a>

[Website screenshots](#website-screenshots) &nbsp; · &nbsp; [Behind the experience](#behind-the-experience) &nbsp; · &nbsp; [Run locally](#run-locally) &nbsp; · &nbsp; [Project notes](Ai.md)

</div>

[![Kivuli opening chapter: two elephants cross the Serengeti at sunset](readme-media/screens/first-light.jpg)](https://thealphasigmas.github.io/kivuli/)

## The experience

Follow a mother elephant and calf across the landscape in a one-minute interactive film. Explore eight chapters at your own pace, then discover an illustrative safari journey through Tanzania.

| Cinematic story | Safari concept |
| --- | --- |
| Real-time landscape and wildlife animation, chapter navigation and timeline controls | Five-day itinerary, destination sketch and downloadable travel brief |

## Website screenshots

Captured from the live Kivuli experience, including its interface and interactive scenes. Select a screenshot to open the website.

<table>
<tr>
<td width="50%" valign="top"><a href="https://thealphasigmas.github.io/kivuli/"><img src="./readme-media/screens/the-crossing.jpg" alt="Actual Kivuli film screen with scene narration, timeline and playback controls" width="100%"></a><br><strong>Chapter 06 · The crossing</strong></td>
<td width="50%" valign="top"><a href="https://thealphasigmas.github.io/kivuli/"><img src="./readme-media/screens/after-dark.jpg" alt="Actual Kivuli nighttime chapter with the invitation to begin the safari journey" width="100%"></a><br><strong>Chapter 08 · After dark</strong></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://thealphasigmas.github.io/kivuli/"><img src="./readme-media/screens/safari-planner.jpg" alt="Actual Kivuli sample itinerary dialog" width="100%"></a><br><strong>Five-day safari planner</strong></td>
<td width="50%" valign="top"><a href="https://thealphasigmas.github.io/kivuli/"><img src="./readme-media/screens/destination-map.jpg" alt="Actual interactive destination sketch dialog" width="100%"></a><br><strong>Explore destinations</strong></td>
</tr>
</table>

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

---

<div align="center">

<a href="https://thealphasigmas.github.io/kivuli/"><img src="./readme-media/studio/launch.svg" alt="Watch and explore" width="190" height="42"></a>

[THE SIGMAS portfolio](https://github.com/thealphasigmas) &nbsp; · &nbsp; [Project & AI notes](Ai.md)

</div>
