# Aura Weddings

A luxury wedding photography marketing site for Aura Weddings, Hyderabad. Built with TanStack Start and deployed on Netlify.

## Key Technologies

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (React 19, TanStack Router v1) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS (CSS variables, animations) |
| Forms | Netlify Forms |
| Deployment | Netlify |
| Language | TypeScript 5.7 (strict mode) |

## Running Locally

```bash
npm install
npm run dev
```

The dev server runs on [http://localhost:3000](http://localhost:3000).

For full Netlify feature emulation (forms, functions):

```bash
npx netlify dev
```

This starts a proxy on port 8888 with Netlify Forms and edge function support.

> **Note:** Netlify Forms submissions do not work in local dev — they require a deployed environment (deploy preview or production).

## Building for Production

```bash
npm run build
```

Output goes to `dist/client/` as configured in `netlify.toml`.
