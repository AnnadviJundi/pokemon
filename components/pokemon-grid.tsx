"use client";

import Link from "next/link";
import { SearchX } from "lucide-react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { LoadingCard } from "@/components/loading-card";
import { PokemonCard } from "@/components/pokemon-card";
import type { PokemonSummary } from "@/types/pokemon";

const CARD_VARIANTS = [
  "hero",
  "standard",
  "wide",
  "standard",
  "tall",
  "standard",
  "standard",
  "wide",
  "standard",
  "standard",
] as const;

export function PokemonGrid({
  pokemon,
  isLoading = false,
  emptyTitle = "No Pokémon found",
  emptyDescription = "Try another scan phrase or clear the filters.",
  emptyActionHref,
  emptyActionLabel,
}: {
  pokemon: PokemonSummary[];
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionHref?: string;
  emptyActionLabel?: string;
}) {
  if (isLoading) {
    return (
      <div className="grid auto-rows-[minmax(16rem,auto)] grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <LoadingCard
            key={index}
            className={index === 0 ? "md:col-span-2 md:row-span-2" : ""}
          />
        ))}
      </div>
    );
  }

  if (pokemon.length === 0) {
    return (
      <Empty className="min-h-80 border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
        <EmptyHeader>
          <EmptyMedia
            variant="icon"
            className="bg-[var(--pokedex-yellow)] text-[var(--pokedex-ink)]"
          >
            <SearchX />
          </EmptyMedia>
          <EmptyTitle className="text-lg font-black">{emptyTitle}</EmptyTitle>
          <EmptyDescription>{emptyDescription}</EmptyDescription>
        </EmptyHeader>
        {emptyActionHref && emptyActionLabel ? (
          <EmptyContent>
            <Link
              href={emptyActionHref}
              className="inline-flex h-9 items-center justify-center rounded-[8px] border border-[var(--pokedex-ink)] bg-[var(--pokedex-red)] px-3 text-sm font-bold text-[var(--pokedex-paper)] shadow-[0_3px_0_var(--pokedex-ink)] transition-transform hover:-translate-y-0.5"
            >
              {emptyActionLabel}
            </Link>
          </EmptyContent>
        ) : null}
      </Empty>
    );
  }

  return (
    <div className="grid auto-rows-[minmax(17rem,auto)] grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {pokemon.map((item, index) => (
        <PokemonCard
          key={item.name}
          pokemon={item}
          index={index}
          variant={CARD_VARIANTS[index % CARD_VARIANTS.length]}
        />
      ))}
    </div>
  );
}
