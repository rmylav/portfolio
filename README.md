# Rekha Mylav — Portfolio

My personal portfolio site: a single-page React app covering my background, skills, experience and recommendations.

**Live site:** [rmylav.github.io/portfolio](https://rmylav.github.io/portfolio)

## Tech stack

- **React 19** with function components and hooks
- **Vite** for development and builds
- **Plain CSS**, one stylesheet per component, plus global styles
- **react-icons** for contact icons
- **GitHub Pages** for hosting, deployed with the `gh-pages` package

## Features

- **Animated hero intro:** the tagline lines fade in one after another, driven by `useState` and a `useEffect` timer that is cleared on each step.
- **ASCII portrait:** `PixelCanvas` draws my photo onto a `<canvas>`, samples each pixel's brightness, and maps it to a character. The characters start at random positions and animate into place with `requestAnimationFrame`.
- **Scroll-aware navigation:** the nav bar changes style after scrolling, and an `IntersectionObserver` highlights the section currently in view.
- **Data-driven sections:** experience, achievements, skills and recommendations live in `src/data/` as plain arrays, so content changes don't touch component code.

## Project structure

```
src/
├── components/   # One component per section (Nav, Hero, About, Skills, ...)
├── data/         # Content: experience, achievements, skills, testimonials
├── styles/       # One CSS file per component, plus global.css
├── assets/       # Profile photo used by the ASCII portrait
├── App.jsx       # Page layout: composes the sections in order
└── main.jsx      # Entry point
```

## Running locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Then open the local URL Vite prints.

## Deploying

```bash
npm run deploy
```

This builds the site into `dist/` and publishes it to the `gh-pages` branch, which GitHub Pages serves. The `base: '/portfolio/'` setting in `vite.config.js` makes asset paths work under the `/portfolio/` subpath.

## Contact

- Email: [r.mylav@gmail.com](mailto:r.mylav@gmail.com)
- LinkedIn: [linkedin.com/in/rekhamylav](https://linkedin.com/in/rekhamylav)
