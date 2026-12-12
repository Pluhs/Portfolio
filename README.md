# Mohammed Al Assad — Portfolio

A React and Vite portfolio for Mohammed Al Assad. The site features an AtlasML screenshot
gallery, an Asyncra recovery simulation, an AeroML pipeline walkthrough, and SGTV App.

**Live site:** https://pluhs.github.io/Portfolio/

## Run locally

```bash
npm install
npm run dev
```

| Version | Preview path | Local branch |
| --- | --- | --- |
| Test 10 · Montréal in motion | `/Portfolio/` or `/Portfolio/?test=10` | `codex/test-10` |
| Test 9 · Montréal to the deep | `/Portfolio/?test=9` | `codex/test-9` |
| Test 8 · Illustrated projects | `/Portfolio/?test=8` | `codex/test-8` |
| Test 7 · Montréal from night to morning | `/Portfolio/?test=7` | `codex/test-7` |
| Test 6 · Studio with Inter | `/Portfolio/?test=6` | `codex/test-6` |
| Test 5 · Colour poster | `/Portfolio/?test=5` | `codex/test-5` |
| Test 4 · Animated portrait | `/Portfolio/?test=4` | `codex/test-4` |
| Test 3 · Rainy studio | `/Portfolio/?test=3` | `codex/test-3` |
| Test 2 · Space explorer | `/Portfolio/?test=2` | `codex/test-2` |
| Test 1 · Portrait | `/Portfolio/?test=1` | `codex/test-1` |

In Test 10, tap the portrait to see the city at dusk. The sound button starts an
original instrumental loop. Follow the metro line to the projects, swipe between
illustrated tickets, and select one to open its demo or gallery. In the studio, open
a project to change the screen, tap the monitor to see the clock, switch the lamp
or pet the cat. Tap the night sky in the contact section to launch fireworks.

Test 9 opens at the Montréal waterfront. Tap the portrait for colour or the paper boat
to jump a wave. Scroll underwater and swipe the project stamps to switch projects.
Tap a stamp to open its gallery, demo or artwork. Open a row in More projects to
change the whale’s screen or tap the screen for Montréal time. The sound button
enables synthesized surf that softens underwater. Audio starts off.

Test 8 carries the portrait’s halftone print style through the portfolio. Select a project
and open its illustration to see the AtlasML screenshots, try the Asyncra simulation,
explore the AeroML pipeline or view the original Secret Garden TV artwork. Under More
projects, expand a row to change the picture on the monitor. Tap the monitor for the
Montréal clock.

Test 7 opens with the animated portrait and project gallery. Choose Studio to visit
the rainy desk, then open a project to change the animation on the monitor.
Experience overlooks the river at sunrise. Let’s talk leads to the daytime studio.

Test 6 uses Test 1’s Inter and DM Mono typography throughout Test 3’s rainy studio.
In any studio with the retro computer, switch the desk lamp, tap the monitor to see the Montréal clock,
or pet the cat. The speaker plays synthesized rain only when enabled.

Test 5 starts with a full-colour portrait. Tap it to switch between the original
photo and a violet and peach print with the Montréal skyline. The work section
changes colour with each project.

In Test 4, move over the name, location or portrait. Tap the portrait to reveal
the original photo in colour and the Montréal skyline. Tap again to return to the print.

In Test 2, drag the astronaut and release it, or tap it to spin. Enter and Space work
on the focused controls. The pause preference is stored in the browser. Tests 2–10
start paused when the system requests reduced motion.

## Production build

```bash
npm run build
npm run preview
```

Pushes to `main` are built and deployed automatically through GitHub Actions and GitHub Pages.

## Projects and experience

The tabs in `src/Work.tsx` support direct links through `#atlasml`, `#asyncra`, `#aeroml`, and
`#sgtv`. Use the arrow keys to switch projects. The gallery also supports the arrow keys
and Escape. Both interactive demos run locally in the browser without sending jobs to a server.

Edit roles and education in `src/Experience.tsx`. The portrait uses the original graduation
photo. If you replace it, update the clip path in `src/Portrait.tsx` to match the new photo.
The education row uses [Concordia University’s official site icon](https://www.concordia.ca/etc/designs/concordia/clientlibs/img/favicons/android-chrome-192x192.png).

## Content notes

- GitHub: https://github.com/Pluhs
- LinkedIn: https://www.linkedin.com/in/mohammed-alassad/
- Set `VITE_ATLASML_WEBSITE_URL` at build time to show a link to AtlasML alongside the gallery.
- The project metrics shown on the site are grounded in the projects' documented local benchmarks and verification records.
