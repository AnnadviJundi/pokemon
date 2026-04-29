# Pokédex Console

A modern Pokédex web app built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, Framer Motion, and PokeAPI.

## Features

- Device-inspired Pokédex UI with tactile panels, scanline screens, and type colors.
- Realtime Pokémon search with type and region filters.
- Infinite scrolling Pokédex grid with varied card layouts.
- Detail pages with official artwork, stats, abilities, evolution chain, and weaknesses.
- Type and region exploration pages.
- Favorites saved to localStorage.
- Two-Pokémon compare view with simple stat bars.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm run build
```

The scripts use `--webpack` because this Windows environment falls back to WASM SWC bindings, while Turbopack requires native bindings.
