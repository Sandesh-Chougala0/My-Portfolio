# Sandesh Chougala — Minecraft-Inspired Portfolio

A clean, recruiter-friendly personal portfolio with a fully Minecraft-inspired interface: a bottom hotbar, player profile hero, inventory-style skills, crafting-table projects, quest-log experience and achievement cards. It stays fast, accessible and easy to scan.

Link : https://sandesh-chougala.netlify.app/

## Overview

This is a single-page React + Vite site. All content is stored locally in component files — there is no CMS, database or backend. The theme is driven entirely by CSS custom properties, so it can be restyled without touching markup.

**Highlights**

- **Minecraft UI** — pixel typography, block borders, hard shadows, grass/dirt/stone palette and a creeper-face logo.
- **Bottom hotbar navigation** — seven icon slots for the site sections, with keyboard shortcuts `1`–`7`.
- **Light / dark themes** — toggle in the top bar; the choice persists in `localStorage`.
- **Responsive** — the hotbar scrolls horizontally on small screens; layouts collapse to a single column on mobile.
- **Accessible** — skip link, visible focus states, semantic landmarks, reduced-motion support and AA contrast in both themes.
- **Honest contact form** — validates input and opens the visitor's email client with a prefilled message. Nothing is stored or fake-submitted.

## Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 18, JSX |
| Build | Vite 5, `@vitejs/plugin-react` |
| Styling | Plain CSS with custom properties (Tailwind/PostCSS are configured but not used by the components) |
| Icons | `lucide-react` |
| Fonts | Press Start 2P, Pixelify Sans, Plus Jakarta Sans, JetBrains Mono (Google Fonts) |
| Quality | ESLint with React and React Hooks plugins |

## Getting started

Requirements: **Node.js 18+** and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:5173
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts Vite in development mode with host access enabled. |
| `npm run build` | Produces an optimized production build in `dist/`. |
| `npm run preview` | Serves the production build locally for a final check. |
| `npm run lint` | Runs ESLint over all JS/JSX files; fails on warnings. |

## Project structure

```text
.
├── index.html              # Meta tags, fonts, favicon, early theme script
├── public/
│   ├── favicon.svg         # Minecraft-style site icon
│   └── robots.txt
├── src/
│   ├── main.jsx            # React entry point
│   ├── App.jsx             # Composition of all page sections
│   ├── index.css           # Global theme tokens, resets, buttons, section headers
│   └── components/
│       ├── Navbar.jsx/.css       # Top bar, theme toggle, bottom hotbar
│       ├── CreeperMark.jsx       # Shared pixel-art creeper SVG logo
│       ├── Hero.jsx/.css         # Player card, XP bar, quick slots
│       ├── About.jsx/.css        # Player profile and attributes
│       ├── Skills.jsx/.css       # Inventory / rarity cards
│       ├── Projects.jsx/.css     # Crafting-table project cards
│       ├── Experience.jsx/.css   # Quest-log timeline
│       ├── Certifications.jsx/.css # Advancement cards
│       ├── Contact.jsx/.css      # Command-block contact form
│       └── Footer.jsx/.css       # World-border footer
├── vite.config.js
└── package.json
```

## Navigation

The bottom hotbar links to the seven page sections. You can also use the keyboard:

| Key | Section |
| --- | --- |
| `1` | Home |
| `2` | Player profile |
| `3` | Inventory / skills |
| `4` | Builds / projects |
| `5` | Quests / experience |
| `6` | Achievements |
| `7` | Trade / contact |

Shortcuts are ignored while typing in form fields or when modifier keys are held.

## Customisation

- **Colours and theme** — edit the `:root` and `[data-theme='light']` blocks in `src/index.css`. Accent rarity colours are overridden there too.
- **Logo** — `src/components/CreeperMark.jsx` is the shared pixel SVG used in the navbar and hero.
- **Section text** — each component owns its content as a local array or JSX block; no separate content API.
- **Profile photo** — replace `src/assets/profile-optimized.jpg` with an optimized copy of `src/assets/profile.jpg`.
- **Résumé** — the hero button points to `/resume.pdf`. Place your PDF at `public/resume.pdf` to enable it.
- **Social links and email** — update the anchors in `Hero.jsx`, `Footer.jsx` and the `EMAIL` constant in `Contact.jsx`.
- **Hosting through a tunnel** — the ngrok host in `vite.config.js` is in `allowedHosts`; add any other tunnel domains you use there.

## Accessibility and quality

- Lighthouse audits currently score **100** for Accessibility, Best Practices and SEO.
- Both palettes were checked for WCAG AA text contrast; the light palette uses darker accents on purpose.
- `prefers-reduced-motion` disables animations, and every interactive element has a visible focus outline.

## Deployment

```bash
npm run build
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.). The site has no client-side routes, so no SPA rewrite rules are needed. Use `npm run preview` to test the built output locally before deploying.

## Contact

- **Email:** sandeshchougala205@gmail.com
- **GitHub:** [Sandesh-Chougala0](https://github.com/Sandesh-Chougala0)
- **LinkedIn:** [sandeshchougala](https://www.linkedin.com/in/sandeshchougala)
