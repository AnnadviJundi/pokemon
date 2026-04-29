"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { FilterBar } from "@/components/filter-bar";
import { PageHeader } from "@/components/page-header";
import { PokemonGrid } from "@/components/pokemon-grid";
import { SearchInput } from "@/components/search-input";
import { POKEMON_PAGE_SIZE } from "@/lib/pokeapi";
import type { PokemonPage, PokemonRarityFilter } from "@/types/pokemon";

export function PokedexPageClient() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [region, setRegion] = useState("all");
  const [rarity, setRarity] = useState<PokemonRarityFilter>("all");
  const deferredSearch = useDeferredValue(search);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const query = useInfiniteQuery({
    queryKey: ["pokedex", deferredSearch, type, region, rarity],
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      fetchPokedexPage({
        offset: pageParam,
        limit: POKEMON_PAGE_SIZE,
        search: deferredSearch,
        type,
        region,
        rarity,
      }),
    getNextPageParam: (lastPage) => lastPage.nextOffset,
  });

  const pokemon = useMemo(
    () => query.data?.pages.flatMap((page) => page.items) ?? [],
    [query.data]
  );
  const total = query.data?.pages[0]?.total ?? 0;

  useEffect(() => {
    const target = sentinelRef.current;

    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && query.hasNextPage && !query.isFetchingNextPage) {
          void query.fetchNextPage();
        }
      },
      { rootMargin: "520px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [query]);

  const resetFilters = () => {
    setSearch("");
    setType("all");
    setRegion("all");
    setRarity("all");
  };

  return (
    <div className="pb-16">
      <PageHeader
        title="Pokédex"
        description="Search fast, filter by type or region, and keep scrolling through the field index."
        action={
          <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] px-3 py-2 font-mono text-xs font-black uppercase text-muted-foreground">
            {query.isLoading ? "syncing" : `${total} entries`}
          </div>
        }
      />
      <section className="mx-auto mt-6 grid w-full max-w-7xl gap-4 px-4 sm:px-6 lg:px-8">
        <SearchInput value={search} onChange={setSearch} />
        <FilterBar
          type={type}
          region={region}
          rarity={rarity}
          onTypeChange={setType}
          onRegionChange={setRegion}
          onRarityChange={setRarity}
          onReset={resetFilters}
        />
      </section>
      <section className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <PokemonGrid
          pokemon={pokemon}
          isLoading={query.isLoading}
          emptyTitle="Scanner found nothing"
          emptyDescription="The filters are probably too specific. Reset the panel and try another scan."
        />
        <div ref={sentinelRef} className="h-6" />
        {query.isFetchingNextPage ? (
          <div className="mt-6 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] px-4 py-2 font-mono text-xs font-black uppercase text-muted-foreground">
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              loading more
            </div>
          </div>
        ) : null}
        {query.hasNextPage ? (
          <div className="mt-6 flex justify-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => void query.fetchNextPage()}
              disabled={query.isFetchingNextPage}
            >
              Load more
            </Button>
          </div>
        ) : null}
      </section>
    </div>
  );
}

async function fetchPokedexPage({
  offset,
  limit,
  search,
  type,
  region,
  rarity,
}: {
  offset: number;
  limit: number;
  search: string;
  type: string;
  region: string;
  rarity: PokemonRarityFilter;
}) {
  const params = new URLSearchParams({
    offset: String(offset),
    limit: String(limit),
    search,
    type,
    region,
    rarity,
  });
  const response = await fetch(`/api/pokedex?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to load Pokédex page");
  }

  return response.json() as Promise<PokemonPage>;
}
