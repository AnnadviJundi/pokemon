import { getFilteredPokemonPage, POKEMON_PAGE_SIZE } from "@/lib/pokeapi";
import type { PokemonRarityFilter } from "@/types/pokemon";

const RARITY_FILTERS = new Set<PokemonRarityFilter>([
  "all",
  "legendary",
  "mythical",
]);

export async function GET(request: Request) {
  const url = new URL(request.url);
  const offset = clampNumber(url.searchParams.get("offset"), 0, 0, 2000);
  const limit = clampNumber(
    url.searchParams.get("limit"),
    POKEMON_PAGE_SIZE,
    1,
    60
  );
  const rarityParam = url.searchParams.get("rarity") ?? "all";
  const rarity = RARITY_FILTERS.has(rarityParam as PokemonRarityFilter)
    ? (rarityParam as PokemonRarityFilter)
    : "all";

  const page = await getFilteredPokemonPage({
    offset,
    limit,
    search: url.searchParams.get("search") ?? "",
    type: url.searchParams.get("type") ?? "all",
    region: url.searchParams.get("region") ?? "all",
    rarity,
  });

  return Response.json(page, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
    },
  });
}

function clampNumber(
  value: string | null,
  fallback: number,
  min: number,
  max: number
) {
  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    return fallback;
  }

  return Math.min(max, Math.max(min, Math.floor(parsed)));
}
