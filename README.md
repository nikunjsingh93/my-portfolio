# Nikunj Singh: portfolio

My portfolio site, live at **[nikunjsingh93.github.io/my-portfolio](https://nikunjsingh93.github.io/my-portfolio/)**.

I'm a senior frontend engineer working with React, Angular and TypeScript. The site covers my work at Arrow Electronics / SiliconExpert and four products I've shipped on my own.

Built with React 19, TypeScript, Vite and Tailwind CSS. It is a static page with no backend, tracking or runtime API calls.

## Run it

Needs Node 22.12 or newer.

```sh
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks and builds to `dist/` |
| `npm test` | Component tests (Vitest, Testing Library) |
| `npm run test:e2e` | Browser tests on desktop, mobile and reduced motion (Playwright) |
| `npm run format:check` | Prettier check |

Local browser tests use Microsoft Edge. CI uses Chromium.

## How it's organized

- `src/content.ts`: jobs, education, skills, projects and links. Most updates only touch this file.
- `src/sections/`: one component per page section.
- `src/components/`: header, footer and project card.
- `src/styles.css`: theme and responsive rules.
- `tests/`: browser tests.

## Accessibility and performance

- Automated axe checks for WCAG A and AA run in CI before every deployment. They don't replace testing with a screen reader.
- Skip link, visible focus, keyboard-friendly mobile menu and reduced-motion support.
- Fonts are self-hosted, and images below the fold load lazily.

## Deployment

Pushing to `main` runs the checks, then deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Credits

Screenshots are from my own projects: [Glass Keep](https://github.com/nikunjsingh93/react-glass-keep), [Liquid Photos](https://github.com/nikunjsingh93/react-liquid-photos), [Mochu AI](https://github.com/nikunjsingh93/Mochu-Local-AI-Assistant) and [Grain Camera](https://play.google.com/store/apps/details?id=com.graincamera). Cascadia Code and DM Sans are used under the SIL Open Font License. License texts are in `public/assets/licenses/`.
