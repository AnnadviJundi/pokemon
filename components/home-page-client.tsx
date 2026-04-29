"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RadioTower, Search } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { PokemonGrid } from "@/components/pokemon-grid";
import { SearchInput } from "@/components/search-input";
import { StatBar } from "@/components/stat-bar";
import { TypeBadge } from "@/components/type-badge";
import {
  formatName,
  formatPokemonId,
  normalizePokemonName,
} from "@/lib/pokeapi";
import { cn } from "@/lib/utils";
import type { PokemonDetail, PokemonSummary } from "@/types/pokemon";

export function HomePageClient({
  popular,
  featured,
}: {
  popular: PokemonSummary[];
  featured: PokemonDetail;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = normalizePokemonName(query);
    router.push(normalized ? `/pokemon/${normalized}` : "/pokedex");
  }

  return (
    <div className="pb-16">
      <section className="mx-auto grid min-h-[calc(100vh-4.5rem)] w-full max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:px-8">
        <motion.div
          className="pokedex-shell relative rounded-[8px] border-2 border-[var(--pokedex-ink)]/80 p-3 sm:p-5"
          initial={false}
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full border-2 border-white/80 bg-[var(--pokedex-blue)] shadow-[0_0_0_4px_rgb(28_24_32_/_18%)]">
                <RadioTower aria-hidden="true" className="size-5 text-white" />
              </span>
              <span className="size-3 rounded-full border border-[var(--pokedex-ink)]/45 bg-[var(--pokedex-red-dark)]" />
              <span className="size-3 rounded-full border border-[var(--pokedex-ink)]/45 bg-[var(--pokedex-yellow)]" />
              <span className="size-3 rounded-full border border-[var(--pokedex-ink)]/45 bg-[var(--pokedex-green)]" />
            </div>
            <span className="font-mono text-xs font-black uppercase text-white/78">
              live scan
            </span>
          </div>
          <div className="grid gap-4 lg:grid-cols-[1fr_16rem]">
            <div className="pokedex-screen scanlines relative min-h-[26rem] overflow-hidden rounded-[8px] border-2 border-[var(--pokedex-ink)]/75 p-5 text-white">
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-sm font-black text-white/60">
                    {formatPokemonId(featured.id)}
                  </p>
                  <h2 className="mt-1 text-4xl font-black leading-none">
                    {formatName(featured.name)}
                  </h2>
                </div>
                <div className="flex gap-2">
                  {featured.types.map((type) => (
                    <TypeBadge key={type} type={type} />
                  ))}
                </div>
              </div>
              <motion.div
                className="relative z-10 mt-6 grid place-items-center"
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={featured.image}
                  alt={formatName(featured.name)}
                  width={360}
                  height={360}
                  priority
                  className="size-72 object-contain drop-shadow-[0_24px_22px_rgb(0_0_0_/_32%)] sm:size-80"
                />
              </motion.div>
              <p className="relative z-10 mt-5 max-w-xl text-sm font-medium leading-6 text-white/76">
                {featured.description}
              </p>
            </div>
            <div className="grid content-between gap-4 rounded-[8px] border-2 border-[var(--pokedex-ink)]/65 bg-[var(--pokedex-paper)] p-4">
              <div className="grid gap-3">
                {featured.stats.slice(0, 4).map((stat) => (
                  <StatBar key={stat.name} stat={stat} compact />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs font-black">
                <div className="rounded-[8px] border border-[var(--pokedex-ink)]/14 bg-white/70 p-3">
                  <span className="block text-muted-foreground">Height</span>
                  <span>{featured.height / 10}m</span>
                </div>
                <div className="rounded-[8px] border border-[var(--pokedex-ink)]/14 bg-white/70 p-3">
                  <span className="block text-muted-foreground">Weight</span>
                  <span>{featured.weight / 10}kg</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="grid gap-6"
          initial={false}
        >
          <div>
            <h1 className="text-5xl font-black leading-none text-[var(--pokedex-ink)] sm:text-6xl">
              Pokédex
            </h1>
            <p className="mt-5 max-w-xl text-lg font-medium leading-8 text-muted-foreground">
              A fast field console for scanning Pokémon, comparing stats, checking
              regions, and saving favorites without losing the playful hardware
              feel.
            </p>
          </div>
          <form
            onSubmit={submitSearch}
            className="tactile-card grid gap-3 rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] p-3"
          >
            <SearchInput value={query} onChange={setQuery} />
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <Button
                type="submit"
                className="h-11 rounded-[8px] border border-[var(--pokedex-ink)] bg-[var(--pokedex-red)] px-4 text-sm font-black text-[var(--pokedex-paper)] shadow-[0_4px_0_var(--pokedex-ink)] transition-all hover:-translate-y-0.5 active:translate-y-px"
              >
                <Search data-icon="inline-start" />
                Search Pokémon
              </Button>
              <Link
                href="/pokedex"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 border-[var(--pokedex-ink)]/20 bg-white/70 font-black"
                )}
              >
                Open Pokédex
                <ArrowRight data-icon="inline-end" />
              </Link>
            </div>
          </form>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-[var(--pokedex-ink)]">
              Popular scans
            </h2>
            <p className="mt-2 text-sm font-medium text-muted-foreground">
              A quick tray of familiar entries, arranged like a messy workbench.
            </p>
          </div>
          <Link
            href="/pokedex"
            className="hidden font-mono text-xs font-black uppercase text-[var(--pokedex-red)] hover:underline sm:inline"
          >
            full index
          </Link>
        </div>
        <PokemonGrid pokemon={popular.slice(0, 8)} />
      </section>
    </div>
  );
}
