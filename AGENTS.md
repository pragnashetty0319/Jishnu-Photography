# AGENTS.md

This document describes the architecture, conventions, and non-obvious decisions in the Aura Weddings codebase for AI agents and developers.

## Project Overview

A single-page luxury wedding photography marketing site for Aura Weddings (Hyderabad). The site is a scrolling SPA built on TanStack Start and deployed on Netlify. There is no backend, no AI assistant, and no product catalog — only the landing page with a Netlify Forms contact form.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS |
| Forms | Netlify Forms (AJAX) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
public/
  contact-form.html   # Netlify Forms build-time skeleton (never shown to users)
  favicon.ico
src/
  routes/
    __root.tsx        # Root HTML shell, head meta, global CSS import
    index.tsx         # Entire site: hero, gallery, about, pricing, contact, lightbox
  styles.css          # All custom CSS — variables, animations, layout, components
  router.tsx          # TanStack Router setup
netlify.toml          # Build: vite build → dist/client, dev port 8888
```

## Key Architecture Decisions

### Single-Route Design
Everything lives in `src/routes/index.tsx` as a single scrolling page. TanStack Router is present but only the root route (`/`) is used.

### Styling
All styles are in `src/styles.css` using plain CSS with CSS custom properties. Tailwind CSS is imported for the reset/baseline only.

**CSS variable system:**
- `--ink` / `--ink-2` / `--ink-3` — dark background layers
- `--gold` / `--gold-light` / `--gold-dim` — gold accent system
- `--cream` — primary text; `--muted` — secondary text
- `--border` — gold-tinted separator lines

**Fonts:** Cormorant Garamond (display, loaded via `@import url(...)` in styles.css) + Jost (body).

### Netlify Forms
The contact form uses Netlify Forms via AJAX. Because TanStack Start renders via React, Netlify cannot detect the form at build time. The fix: `public/contact-form.html` — a hidden static file Netlify scans to register the form. The React component POSTs to `/contact-form.html` with `application/x-www-form-urlencoded`. See `.agents/skills/netlify-forms-tanstack/SKILL.md` for the full pattern.

### Scroll Animations
A `useReveal` hook (defined in `index.tsx`) attaches a single `IntersectionObserver` to all `.reveal` elements after mount, adding `.visible` to trigger CSS transitions.

### Gallery Filtering + Lightbox
Gallery items are filtered client-side via React state. The lightbox is a CSS-transition fixed overlay. No external animation or lightbox libraries are used.

## Conventions

- **No icon libraries** — icons are inline SVG paths
- **No animation libraries** — all motion is CSS `transition` / `@keyframes`
- **No comments on obvious code** — only on non-obvious constraints (e.g. Netlify Forms skeleton)
- **Helper components/hooks colocated** — defined in the same file as the route when small

## Development Commands

```bash
npm run dev      # Start Vite dev server (port 3000)
npx netlify dev  # Start with Netlify emulation (port 8888, use this for form testing)
npm run build    # Production build → dist/client/
```
