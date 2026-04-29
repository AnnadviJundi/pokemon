"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Heart, Search } from "lucide-react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { buttonVariants } from "@/components/ui/button";
import { useFavorites } from "@/components/favorite-button";
import { LoadingCard } from "@/components/loading-card";
import { PageHeader } from "@/components/page-header";
import { PokemonGrid } from "@/components/pokemon-grid";
import { getPokemonSummaries } from "@/lib/pokeapi";
import { cn } from "@/lib/utils";

export function FavoritesPageClient() {
  const { ready, favorites } = useFavorites();
  const query = useQuery({
    queryKey: ["favorites", favorites],
    enabled: ready && favorites.length > 0,
    queryFn: () => getPokemonSummaries(favorites),
  });

  return (
    <div className="pb-16">
      <PageHeader
        title="Favorites"
        description="Saved locally in this browser, so your field tray is quick and private."
        action={
          <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] px-3 py-2 font-mono text-xs font-black uppercase text-muted-foreground">
            {favorites.length} saved
          </div>
        }
      />
      <section className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {!ready ? (
          <div className="grid auto-rows-[minmax(16rem,auto)] grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <LoadingCard key={index} />
            ))}
          </div>
        ) : favorites.length === 0 ? (
          <Empty className="min-h-96 border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
            <EmptyHeader>
              <EmptyMedia
                variant="icon"
                className="bg-[var(--pokedex-yellow)] text-[var(--pokedex-ink)]"
              >
                <Heart />
              </EmptyMedia>
              <EmptyTitle className="text-lg font-black">
                Your tray is empty
              </EmptyTitle>
              <EmptyDescription>
                Tap the heart on any Pokémon card or detail page to keep it here.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Link
                href="/pokedex"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "border border-[var(--pokedex-ink)] bg-[var(--pokedex-red)] font-bold text-[var(--pokedex-paper)] shadow-[0_3px_0_var(--pokedex-ink)] hover:-translate-y-0.5"
                )}
              >
                <Search data-icon="inline-start" />
                Browse Pokédex
              </Link>
            </EmptyContent>
          </Empty>
        ) : (
          <PokemonGrid
            pokemon={query.data ?? []}
            isLoading={query.isLoading}
            emptyTitle="Favorites failed to load"
            emptyDescription="The saved names are here, but PokeAPI did not return card data."
          />
        )}
      </section>
    </div>
  );
}
