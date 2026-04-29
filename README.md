# Pokedex Console

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![PokeAPI](https://img.shields.io/badge/Data-PokeAPI-ef5350?style=for-the-badge)

A modern Pokedex web app inspired by the original handheld device. It combines a playful retro console interface with fast search, filters, rich Pokemon details, favorites, and comparison tools.

![Pokedex Console preview](public/design/pokedex-device-concept.png)

## Highlights

- Device-inspired UI with red shell panels, scanline screens, tactile buttons, type colors, and responsive layouts.
- Fast Pokedex browsing with realtime search, type filters, region filters, and infinite scrolling.
- Legendary and Mythical filtering using `pokemon-species` data from PokeAPI.
- Detail pages with official artwork, stats, abilities, height, weight, description, evolution chain, and type weaknesses.
- Favorites stored in `localStorage`.
- Compare page for two Pokemon with stat bars, type badges, and size comparison.
- Loading skeletons, empty states, hover feedback, and lightweight Framer Motion interactions.

## Pages

| Route | Description |
| --- | --- |
| `/` | Homepage with device-style hero, search, and popular Pokemon preview |
| `/pokedex` | Searchable and filterable Pokedex grid |
| `/pokemon/[name]` | Pokemon detail page |
| `/types` | All Pokemon types |
| `/types/[type]` | Type matchups and Pokemon by type |
| `/regions` | Region overview |
| `/regions/[region]` | Regional Pokedex information |
| `/favorites` | Saved favorite Pokemon |
| `/compare` | Two-Pokemon comparison tool |
| `/about` | Project notes and credits |

## Tech Stack

- **Framework:** Next.js App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI:** shadcn/ui
- **Data fetching:** TanStack Query + cached server helpers
- **Animation:** Framer Motion
- **Data source:** PokeAPI

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

The project uses `--webpack` in the Next.js scripts because this Windows environment falls back to WASM SWC bindings, while Turbopack requires native bindings.

## Project Structure

```text
app/
  api/pokedex/route.ts
  pokedex/page.tsx
  pokemon/[name]/page.tsx
  types/page.tsx
  regions/page.tsx
  favorites/page.tsx
  compare/page.tsx

components/
  pokemon-card.tsx
  pokemon-grid.tsx
  filter-bar.tsx
  rarity-badge.tsx
  type-badge.tsx
  stat-bar.tsx
  evolution-chain.tsx

lib/
  pokeapi.ts
  utils.ts

types/
  pokemon.ts
```

## Data and Caching

The app uses PokeAPI for Pokemon, species, type, region, and evolution data. Legendary and Mythical filters are powered by `pokemon-species` fields:

- `is_legendary`
- `is_mythical`

Species data is cached in the local data layer to avoid repeated fetches and keep the UI responsive.

## Credits

Pokemon data and artwork are provided by [PokeAPI](https://pokeapi.co/).

Pokemon and Pokemon character names are trademarks of Nintendo, Game Freak, and The Pokemon Company.
