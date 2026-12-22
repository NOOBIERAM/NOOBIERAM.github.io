# Portfolio — Rotsiniaina RAMANANTSOA (RoutsGG)

Portfolio personnel au style technique et modulaire (grille, cartes, accents teal) — React 19 + Vite + Tailwind CSS v4.

Déployé sur **https://noobieram.github.io** via GitHub Pages (branche `gh-pages`, repo `NOOBIERAM.github.io`).

## Stack

- Vite 7+, React 19, TypeScript 5.8 (strict)
- Tailwind CSS v4 via `@tailwindcss/vite` (`@theme`, variables CSS)
- `lucide-react` pour les icônes
- Animations légères : IntersectionObserver, `requestAnimationFrame`, CSS transforms

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev      # http://localhost:5173
npm run lint     # eslint, 0 warning
npm run build    # tsc -b && vite build  -> dist/
npm run preview  # preview du build
```

## Déploiement GitHub Pages

Le repo doit être nommé `NOOBIERAM.github.io` pour être servi à la racine.

```bash
npm run deploy   # predeploy -> build, puis gh-pages -d dist
```

Ou via GitHub Actions : un push sur `main` déclenche le build et le déploiement sur `gh-pages`.

## Structure

```
src/
├─ components/layout   → Header (navigation sticky, menu mobile, scrollspy)
├─ components/sections → Hero, About, Collage, Manifesto, Forward,
│                        Background (expérience, éducation, skills, certification),
│                        Projects, Contact (footer)
├─ data/               → profile, education, experiences, skills, projects,
│                        certifications, qualities
├─ hooks/              → useReveal, useScrollSpy, useParallax
├─ types/              → index.ts
├─ styles/index.css    → @import "tailwindcss" + @theme + animations éditoriales
├─ App.tsx
└─ main.tsx
```

## Design system

- Fond : `#fafafa` avec trame de points subtile
- Surfaces : `#ffffff` (panneaux et cartes arrondis)
- Texte : `#171717` / secondaire `#737373`
- Accent : `#0f766e` / `#14b8a6` (palette teal héritée du design existant)
- Bordures : `#e5e5e5`
- Typographie : Space Grotesk (titres), Inter (texte), JetBrains Mono (labels techniques)
- Sections : Hero, Who I Am (surlignage animé au scroll), collage photo avec parallaxe,
  Manifeste (panneau sombre), Always Pushing Forward, Expérience & Toolkit, Selected Work,
  Contact Footer teal
- Respect de `prefers-reduced-motion` et navigation clavier complète

## Licence

© 2026 RoutsGG — NOOBIERAM
