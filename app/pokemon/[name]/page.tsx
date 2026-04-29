import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Ruler, Scale } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { EvolutionChain } from "@/components/evolution-chain";
import { FavoriteButton } from "@/components/favorite-button";
import { PokemonRarityBadges } from "@/components/rarity-badge";
import { StatBar } from "@/components/stat-bar";
import { TypeBadge } from "@/components/type-badge";
import {
  TYPE_META,
  formatName,
  formatPokemonId,
  getPokemonDetail,
} from "@/lib/pokeapi";
import { cn } from "@/lib/utils";

type PageProps = {
  params: Promise<{
    name: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { name } = await params;

  try {
    const pokemon = await getPokemonDetail(name);
    return {
      title: `${formatName(pokemon.name)} | Pokédex Console`,
      description: pokemon.description,
    };
  } catch {
    return {
      title: "Pokémon not found | Pokédex Console",
    };
  }
}

export default async function PokemonDetailPage({ params }: PageProps) {
  const { name } = await params;
  const pokemon = await getPokemonDetail(name).catch(() => null);

  if (!pokemon) {
    notFound();
  }

  const primaryMeta = TYPE_META[pokemon.types[0]] ?? TYPE_META.unknown;

  return (
    <div className="pb-16">
      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="grid gap-4">
          <Link
            href="/pokedex"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "w-fit border-[var(--pokedex-ink)]/18 bg-[var(--pokedex-paper)]"
            )}
          >
            <ArrowLeft data-icon="inline-start" />
            Back to Pokédex
          </Link>

          <div className="pokedex-shell rounded-[8px] border-2 border-[var(--pokedex-ink)]/80 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="size-5 rounded-full border border-white/70 bg-[var(--pokedex-blue)]" />
                <span className="size-3 rounded-full border border-[var(--pokedex-ink)]/40 bg-[var(--pokedex-yellow)]" />
                <span className="size-3 rounded-full border border-[var(--pokedex-ink)]/40 bg-[var(--pokedex-green)]" />
              </div>
              <span className="font-mono text-xs font-black uppercase text-white/72">
                specimen view
              </span>
            </div>
            <div
              className="pokedex-screen scanlines relative grid min-h-[28rem] place-items-center overflow-hidden rounded-[8px] border-2 border-[var(--pokedex-ink)]/75"
              style={{
                background:
                  `linear-gradient(140deg, ${primaryMeta.glow} 0%, #0b5680 32%, #07263e 100%)`,
              }}
            >
              <Image
                src={pokemon.image}
                alt={formatName(pokemon.name)}
                width={460}
                height={460}
                priority
                className="relative z-10 size-[20rem] object-contain drop-shadow-[0_28px_26px_rgb(0_0_0_/_34%)] sm:size-[26rem]"
              />
            </div>
          </div>
        </div>

        <div className="grid content-start gap-5">
          <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] p-5 shadow-[inset_0_1px_0_rgb(255_255_255_/_80%)]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-sm font-black text-muted-foreground">
                  {formatPokemonId(pokemon.id)}
                </p>
                <h1 className="mt-1 text-5xl font-black leading-none text-[var(--pokedex-ink)]">
                  {formatName(pokemon.name)}
                </h1>
                <p className="mt-3 font-mono text-sm font-bold uppercase text-muted-foreground">
                  {pokemon.genus}
                </p>
              </div>
              <FavoriteButton name={pokemon.name} label />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <PokemonRarityBadges pokemon={pokemon} />
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>
            <p className="mt-5 max-w-2xl text-base font-medium leading-7 text-muted-foreground">
              {pokemon.description}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
              <CardHeader>
                <CardTitle className="text-xl font-black">Vitals</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[8px] border border-[var(--pokedex-ink)]/10 bg-white/72 p-3">
                    <Ruler aria-hidden="true" className="mb-2 size-4 text-[var(--pokedex-blue)]" />
                    <p className="font-mono text-xs font-black uppercase text-muted-foreground">
                      Height
                    </p>
                    <p className="text-lg font-black">{pokemon.height / 10}m</p>
                  </div>
                  <div className="rounded-[8px] border border-[var(--pokedex-ink)]/10 bg-white/72 p-3">
                    <Scale aria-hidden="true" className="mb-2 size-4 text-[var(--pokedex-red)]" />
                    <p className="font-mono text-xs font-black uppercase text-muted-foreground">
                      Weight
                    </p>
                    <p className="text-lg font-black">{pokemon.weight / 10}kg</p>
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-mono text-xs font-black uppercase text-muted-foreground">
                    Abilities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {pokemon.abilities.map((ability) => (
                      <span
                        key={ability}
                        className="rounded-[6px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-yellow)]/65 px-2 py-1 text-sm font-bold"
                      >
                        {formatName(ability)}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
              <CardHeader>
                <CardTitle className="text-xl font-black">Weak to</CardTitle>
              </CardHeader>
              <CardContent>
                {pokemon.weaknesses.length ? (
                  <div className="flex flex-wrap gap-2">
                    {pokemon.weaknesses.map((type) => (
                      <TypeBadge key={type} type={type} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No standard weakness found in the current type chart.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
            <CardHeader>
              <CardTitle className="text-xl font-black">Base stats</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              {pokemon.stats.map((stat) => (
                <StatBar key={stat.name} stat={stat} />
              ))}
            </CardContent>
          </Card>

          <Card className="border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
            <CardHeader>
              <CardTitle className="text-xl font-black">Evolution chain</CardTitle>
            </CardHeader>
            <CardContent>
              <EvolutionChain evolution={pokemon.evolution} />
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
