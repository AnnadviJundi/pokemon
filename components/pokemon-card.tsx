"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { FavoriteButton } from "@/components/favorite-button";
import { PokemonRarityBadges } from "@/components/rarity-badge";
import { TypeBadge } from "@/components/type-badge";
import { TYPE_META, formatName, formatPokemonId } from "@/lib/pokeapi";
import { cn } from "@/lib/utils";
import type { PokemonSummary } from "@/types/pokemon";

type PokemonCardVariant = "standard" | "wide" | "tall" | "hero";

const variantClasses: Record<PokemonCardVariant, string> = {
  standard: "",
  wide: "md:col-span-2",
  tall: "md:row-span-2",
  hero: "md:col-span-2 md:row-span-2",
};

export function PokemonCard({
  pokemon,
  index = 0,
  variant = "standard",
  className,
}: {
  pokemon: PokemonSummary;
  index?: number;
  variant?: PokemonCardVariant;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const primaryType = pokemon.types[0];
  const meta = TYPE_META[primaryType] ?? TYPE_META.unknown;
  const isLarge = variant === "hero" || variant === "tall";

  return (
    <motion.article
      className={cn("h-full", variantClasses[variant], className)}
      initial={false}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -6,
              rotate: variant === "standard" ? -0.4 : 0,
            }
      }
    >
      <Card className="tactile-card relative h-full border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] p-0">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-2"
          style={{ backgroundColor: meta.bg }}
        />
        <CardHeader className="gap-2 px-4 pt-5">
          <CardAction>
            <FavoriteButton name={pokemon.name} />
          </CardAction>
          <CardDescription className="font-mono text-xs font-black text-muted-foreground">
            {formatPokemonId(pokemon.id)}
          </CardDescription>
          <CardTitle className="text-xl font-black text-[var(--pokedex-ink)]">
            {formatName(pokemon.name)}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 px-4">
          <Link
            href={`/pokemon/${pokemon.name}`}
            className={cn(
              "scanlines relative grid place-items-center overflow-hidden rounded-[8px] border border-[var(--pokedex-ink)]/12",
              isLarge ? "min-h-64" : "min-h-44"
            )}
            style={{
              background:
                `linear-gradient(150deg, ${meta.glow} 0%, #fffdf5 46%, ${meta.bg} 100%)`,
            }}
          >
            <Image
              src={pokemon.image}
              alt={formatName(pokemon.name)}
              width={isLarge ? 280 : 190}
              height={isLarge ? 280 : 190}
              className={cn(
                "relative z-10 object-contain drop-shadow-[0_18px_18px_rgb(28_24_32_/_22%)] transition-transform duration-300 group-hover/card:scale-105",
                isLarge ? "size-60" : "size-40"
              )}
              sizes={
                variant === "standard"
                  ? "(min-width: 1024px) 25vw, 50vw"
                  : "(min-width: 1024px) 40vw, 90vw"
              }
              priority={index < 4}
            />
          </Link>
          <div className="flex flex-wrap gap-2">
            <PokemonRarityBadges pokemon={pokemon} />
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
        </CardContent>
        <CardFooter className="mt-auto justify-between gap-3 border-[var(--pokedex-ink)]/10 bg-[var(--pokedex-ink)]/[0.035]">
          <div className="min-w-0 font-mono text-xs font-bold text-muted-foreground">
            <span>{pokemon.height / 10}m</span>
            <span className="mx-2 text-[var(--pokedex-ink)]/25">/</span>
            <span>{pokemon.weight / 10}kg</span>
          </div>
          <Link
            href={`/pokemon/${pokemon.name}`}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Scan
            <ArrowUpRight data-icon="inline-end" />
          </Link>
        </CardFooter>
      </Card>
    </motion.article>
  );
}
