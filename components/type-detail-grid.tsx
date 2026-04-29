"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { PokemonGrid } from "@/components/pokemon-grid";
import { getTypePokemonPage } from "@/lib/pokeapi";

export function TypeDetailGrid({ type }: { type: string }) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const query = useInfiniteQuery({
    queryKey: ["type-pokemon", type],
    initialPageParam: 0,
    queryFn: ({ pageParam }) => getTypePokemonPage(type, pageParam, 20),
    getNextPageParam: (lastPage) => lastPage.nextOffset,
  });

  const pokemon = useMemo(
    () => query.data?.pages.flatMap((page) => page.items) ?? [],
    [query.data]
  );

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
      { rootMargin: "480px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [query]);

  return (
    <div>
      <PokemonGrid
        pokemon={pokemon}
        isLoading={query.isLoading}
        emptyTitle="No roster data"
        emptyDescription="PokeAPI did not return Pokémon for this type yet."
      />
      <div ref={sentinelRef} className="h-6" />
      {query.isFetchingNextPage ? (
        <div className="mt-4 flex items-center justify-center gap-2 font-mono text-xs font-black uppercase text-muted-foreground">
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          loading roster
        </div>
      ) : null}
    </div>
  );
}
