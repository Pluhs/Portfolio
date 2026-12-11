# Mohammed Al Assad — Portfolio

A React and Vite portfolio for Mohammed Al Assad. The site features an AtlasML screenshot
gallery, an Asyncra recovery simulation, an AeroML pipeline walkthrough, and SGTV App.

**Live site:** https://pluhs.github.io/Portfolio/

## Run locally

```bash
npm install
npm run dev
```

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
