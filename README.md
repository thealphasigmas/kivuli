<div align="center">

**THE SIGMAS · INTERACTIVE STORYTELLING**

# KIVULI
### The Long Walk

A cinematic, scroll-driven Serengeti story that opens into a five-day northern Tanzania safari concept.

<a href="https://thealphasigmas.github.io/kivuli/"><img src="./readme-media/studio/launch.svg" alt="Watch and explore" width="190" height="42"></a> &nbsp; <a href="#how-to-explore"><img src="./readme-media/studio/guide.svg" alt="How to explore" width="178" height="42"></a>

[Image gallery](#the-world-of-kivuli) &nbsp; · &nbsp; [Behind the experience](#behind-the-experience) &nbsp; · &nbsp; [Run locally](#run-locally) &nbsp; · &nbsp; [Project notes](Ai.md)

</div>

[![Kivuli opening chapter: two elephants cross the Serengeti at sunset](readme-media/the-long-walk.webp)](https://thealphasigmas.github.io/kivuli/)

## The experience

Follow a mother elephant and calf across the landscape in a one-minute interactive film. Explore eight chapters at your own pace, then discover an illustrative safari journey through Tanzania.

| Cinematic story | Safari concept |
| --- | --- |
| Real-time landscape and wildlife animation, chapter navigation and timeline controls | Five-day itinerary, destination sketch and downloadable travel brief |

## The world of Kivuli

<a href="https://thealphasigmas.github.io/kivuli/"><img src="./0.webp" width="100%" alt="Golden savannah at sunrise with acacia trees and layered distant hills"></a>

<a href="https://thealphasigmas.github.io/kivuli/"><img src="./4.webp" width="100%" alt="An elephant walking through golden grass beneath an acacia tree"></a>

### Beyond the film

Explore the campaign's safari imagery and destination concepts.

<table>
<tr>
<td width="50%" valign="top"><a href="https://thealphasigmas.github.io/kivuli/"><img src="./s0.webp" width="100%" alt="Lion in golden savannah grasses"></a><br><strong>Wildlife encounters</strong></td>
<td width="50%" valign="top"><a href="https://thealphasigmas.github.io/kivuli/"><img src="./s1.webp" width="100%" alt="Safari vehicle watching giraffes at sunrise"></a><br><strong>The safari journey</strong></td>
</tr>
<tr>
<td colspan="2" valign="top"><a href="https://thealphasigmas.github.io/kivuli/"><img src="./s3.webp" width="100%" alt="Green Ngorongoro-inspired crater landscape and lake beneath distant mountains"></a><br><strong>Northern Tanzania itinerary concept</strong></td>
</tr>
</table>

[**Watch and explore Kivuli**](https://thealphasigmas.github.io/kivuli/)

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
