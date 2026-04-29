"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { ChevronsUpDown, Gauge } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { PageHeader } from "@/components/page-header";
import { PokemonRarityBadges } from "@/components/rarity-badge";
import { SearchInput } from "@/components/search-input";
import { TypeBadge } from "@/components/type-badge";
import {
  formatName,
  formatPokemonId,
  getAllPokemonResources,
  getPokemonDetail,
} from "@/lib/pokeapi";
import { cn } from "@/lib/utils";
import type { NamedResource, PokemonDetail, PokemonStat } from "@/types/pokemon";

const DEFAULT_A = "pikachu";
const DEFAULT_B = "charizard";

export function ComparePageClient() {
  const [first, setFirst] = useState(DEFAULT_A);
  const [second, setSecond] = useState(DEFAULT_B);
  const firstQuery = useQuery({
    queryKey: ["compare-pokemon", first],
    queryFn: () => getPokemonDetail(first),
  });
  const secondQuery = useQuery({
    queryKey: ["compare-pokemon", second],
    queryFn: () => getPokemonDetail(second),
  });
  const firstPokemon = firstQuery.data;
  const secondPokemon = secondQuery.data;

  return (
    <div className="pb-16">
      <PageHeader
        title="Compare"
        description="Pick two entries and let the console show the stat pressure without burying you in numbers."
      />
      <section className="mx-auto mt-8 grid w-full max-w-7xl gap-5 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3 rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] p-3 md:grid-cols-2">
          <PokemonPicker label="Slot A" value={first} onChange={setFirst} />
          <PokemonPicker label="Slot B" value={second} onChange={setSecond} />
        </div>

        {firstPokemon && secondPokemon ? (
          <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
              <CompareProfile pokemon={firstPokemon} accent="var(--pokedex-blue)" />
              <CompareProfile pokemon={secondPokemon} accent="var(--pokedex-red)" />
            </div>
            <Card className="tactile-card border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
              <CardHeader>
                <CardTitle className="text-2xl font-black">Stat pressure</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-5">
                {firstPokemon.stats.map((stat) => {
                  const challenger = secondPokemon.stats.find(
                    (item) => item.name === stat.name
                  );

                  return challenger ? (
                    <ComparisonBar
                      key={stat.name}
                      left={stat}
                      right={challenger}
                      leftName={firstPokemon.name}
                      rightName={secondPokemon.name}
                    />
                  ) : null;
                })}
                <SizeCompare first={firstPokemon} second={secondPokemon} />
              </CardContent>
            </Card>
          </div>
        ) : (
          <Empty className="min-h-96 border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
            <EmptyHeader>
              <EmptyMedia
                variant="icon"
                className="bg-[var(--pokedex-yellow)] text-[var(--pokedex-ink)]"
              >
                <Gauge />
              </EmptyMedia>
              <EmptyTitle className="text-lg font-black">
                Warming up compare module
              </EmptyTitle>
              <EmptyDescription>
                The console is fetching both specimens before drawing the bars.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </section>
    </div>
  );
}

function PokemonPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const listQuery = useQuery({
    queryKey: ["all-pokemon-resources"],
    queryFn: getAllPokemonResources,
  });
  const options = useMemo(() => {
    const normalized = search.trim().toLowerCase().replace(/\s+/g, "-");
    return (listQuery.data ?? [])
      .filter((pokemon) => pokemon.name.includes(normalized))
      .slice(0, 40);
  }, [listQuery.data, search]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" className="h-12 justify-between" />}>
        <span className="flex min-w-0 flex-col items-start">
          <span className="font-mono text-[0.68rem] font-black uppercase text-muted-foreground">
            {label}
          </span>
          <span className="truncate font-black">{formatName(value)}</span>
        </span>
        <ChevronsUpDown data-icon="inline-end" />
      </DialogTrigger>
      <DialogContent className="max-w-xl rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
        <DialogHeader>
          <DialogTitle className="text-xl font-black">
            Choose Pokémon
          </DialogTitle>
          <DialogDescription>
            Search by name, then select one entry for {label}.
          </DialogDescription>
        </DialogHeader>
        <SearchInput value={search} onChange={setSearch} autoFocus />
        <div className="grid max-h-80 gap-2 overflow-y-auto pr-1">
          {options.map((pokemon) => (
            <PickerRow
              key={pokemon.name}
              pokemon={pokemon}
              selected={pokemon.name === value}
              onPick={() => {
                onChange(pokemon.name);
                setOpen(false);
              }}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function PickerRow({
  pokemon,
  selected,
  onPick,
}: {
  pokemon: NamedResource;
  selected: boolean;
  onPick: () => void;
}) {
  const id = Number(pokemon.url.match(/\/pokemon\/(\d+)\//)?.[1] ?? 0);

  return (
    <button
      type="button"
      onClick={onPick}
      className={cn(
        "flex items-center justify-between rounded-[8px] border p-2 text-left transition-all",
        selected
          ? "border-[var(--pokedex-ink)] bg-[var(--pokedex-yellow)] shadow-[0_2px_0_var(--pokedex-ink)]"
          : "border-[var(--pokedex-ink)]/10 bg-white/70 hover:-translate-y-0.5 hover:border-[var(--pokedex-ink)]/28"
      )}
    >
      <span className="font-bold">{formatName(pokemon.name)}</span>
      <span className="font-mono text-xs font-black text-muted-foreground">
        {formatPokemonId(id)}
      </span>
    </button>
  );
}

function CompareProfile({
  pokemon,
  accent,
}: {
  pokemon: PokemonDetail;
  accent: string;
}) {
  return (
    <Card className="tactile-card border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
      <CardHeader>
        <CardTitle className="text-2xl font-black">{formatName(pokemon.name)}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div
          className="scanlines grid min-h-56 place-items-center rounded-[8px] border border-[var(--pokedex-ink)]/12"
          style={{
            background: `linear-gradient(145deg, ${accent} 0%, #fffdf5 78%)`,
          }}
        >
          <Image
            src={pokemon.image}
            alt={formatName(pokemon.name)}
            width={190}
            height={190}
            className="size-44 object-contain drop-shadow-[0_16px_16px_rgb(28_24_32_/_22%)]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <PokemonRarityBadges pokemon={pokemon} />
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ComparisonBar({
  left,
  right,
  leftName,
  rightName,
}: {
  left: PokemonStat;
  right: PokemonStat;
  leftName: string;
  rightName: string;
}) {
  const max = Math.max(left.value, right.value, 120);
  const leftWidth = Math.round((left.value / max) * 100);
  const rightWidth = Math.round((right.value / max) * 100);

  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-black uppercase text-muted-foreground">
          {formatName(left.name)}
        </span>
        <span className="font-mono text-xs font-black text-[var(--pokedex-ink)]">
          {left.value} / {right.value}
        </span>
      </div>
      <div className="grid gap-1">
        <StatRow
          label={formatName(leftName)}
          value={left.value}
          width={leftWidth}
          color="var(--pokedex-blue)"
          winner={left.value >= right.value}
        />
        <StatRow
          label={formatName(rightName)}
          value={right.value}
          width={rightWidth}
          color="var(--pokedex-red)"
          winner={right.value >= left.value}
        />
      </div>
    </div>
  );
}

function StatRow({
  label,
  value,
  width,
  color,
  winner,
}: {
  label: string;
  value: number;
  width: number;
  color: string;
  winner: boolean;
}) {
  return (
    <div className="grid grid-cols-[7rem_1fr_2.5rem] items-center gap-2 text-xs">
      <span className="truncate font-bold text-muted-foreground">{label}</span>
      <div className="h-3 rounded-[6px] border border-[var(--pokedex-ink)]/10 bg-[var(--pokedex-ink)]/8">
        <div
          className="h-full rounded-[6px]"
          style={{
            width: `${width}%`,
            backgroundColor: color,
            opacity: winner ? 1 : 0.55,
          }}
        />
      </div>
      <span className="font-mono font-black tabular-nums">{value}</span>
    </div>
  );
}

function SizeCompare({
  first,
  second,
}: {
  first: PokemonDetail;
  second: PokemonDetail;
}) {
  return (
    <div className="grid gap-3 rounded-[8px] border border-[var(--pokedex-ink)]/10 bg-white/60 p-3 sm:grid-cols-2">
      <SizeTile title="Height" first={first.height / 10} second={second.height / 10} unit="m" />
      <SizeTile title="Weight" first={first.weight / 10} second={second.weight / 10} unit="kg" />
    </div>
  );
}

function SizeTile({
  title,
  first,
  second,
  unit,
}: {
  title: string;
  first: number;
  second: number;
  unit: string;
}) {
  return (
    <div className="rounded-[8px] border border-[var(--pokedex-ink)]/10 bg-[var(--pokedex-paper)] p-3">
      <p className="font-mono text-xs font-black uppercase text-muted-foreground">
        {title}
      </p>
      <p className="mt-2 text-sm font-bold">
        {first}
        {unit}
        <span className="mx-2 text-muted-foreground">vs</span>
        {second}
        {unit}
      </p>
    </div>
  );
}
