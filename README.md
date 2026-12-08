# Falah's Web

Personal portfolio website for **Falah Suta** (Software Engineer), showcasing background, work experience, and projects with smooth font-gated intro animations and responsive desktop/mobile layouts.

**Live:** https://falahsuta.github.io/dev

## Tech Stack

- **React 18** + **Vite 6**
- **Pure CSS** with centralized design tokens (`src/style/tokens.css`)
- **anime.js** & **react-transition-group** for hero typography and page transitions
- **Remix Icon** & **Google Fonts** (`Recursive`, `Fira Sans Condensed`)
- **GitHub Pages** (`gh-pages`) for static deployment

## Project Structure

```text
├── index.html                   # Vite entry HTML (font preconnects & stylesheets)
├── vite.config.js               # Vite config (base: "/dev/")
├── public/                      # Static assets (favicon, manifest, robots.txt)
└── src/
    ├── constants/               # Navigation keys & menu items
    ├── context/                 # React Context for active navigation state
    ├── data/                    # Centralized portfolio copy, links, experience & projects
    │   ├── siteContent.js       # Home & About copy
    │   ├── links.js             # Social & Resume/CV links
    │   ├── experience.js        # Work experience cards & detail bullets
    │   └── projects.js          # Project showcase cards & detail previews
    ├── hooks/                   # Custom hooks (fonts ready, canvas fade-in, hero anim, responsive)
    ├── style/                   # Design tokens & component stylesheets
    └── components/
        ├── shared/              # Boxer, Sidebar, Modal, ShowcaseCard, DetailDialogShell, ScrollHint
        └── pages/               # Home, Experience, Projects, About (desktop + mobile)
```

## Updating Content

All copy, links, experience bullets, and project entries live under `src/data/`:

- **Hero & About text:** `src/data/siteContent.js`
- **Social & Resume links:** `src/data/links.js`
- **Work experience:** `src/data/experience.js` *(detail dialogs auto-paginate every 4 bullets)*
- **Projects:** `src/data/projects.js`

## Development

Requires **Node.js 18+**.

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:3006/dev/)
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

## Deployment

Deploys the production `dist/` bundle to the `gh-pages` branch:

```bash
npm run deploy
```
