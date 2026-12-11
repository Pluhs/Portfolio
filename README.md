# Mohammed Al Assad — Portfolio

A React and Vite portfolio for Mohammed Al Assad. The site features an AtlasML screenshot
gallery, an Asyncra recovery simulation, an AeroML pipeline walkthrough, and SGTV App.

**Live site:** https://pluhs.github.io/Portfolio/

## Run locally

```bash
npm install
npm run dev
```

Open `/Portfolio/` for Test 2 or `/Portfolio/?test=1` for Test 1. Both URLs support the same
project links. The saved Test 1 branch is `codex/test-1`.

In Test 2, drag the astronaut and release it, or tap it to spin. Enter and Space also
work when the astronaut has focus. The pause button remembers your preference in this
browser. A system preference for reduced motion starts the page paused.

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

## Content notes

- GitHub: https://github.com/Pluhs
- LinkedIn: https://www.linkedin.com/in/mohammed-alassad/
- Set `VITE_ATLASML_WEBSITE_URL` at build time to replace “Website in progress” with a link to AtlasML.
- The project metrics shown on the site are grounded in the projects' documented local benchmarks and verification records.
