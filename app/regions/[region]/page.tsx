import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlertTriangle, MapPinned } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { PokemonGrid } from "@/components/pokemon-grid";
import { formatName, getRegionDetail } from "@/lib/pokeapi";

type PageProps = {
  params: Promise<{
    region: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { region } = await params;

  return {
    title: `${formatName(region)} Region | Pokédex Console`,
    description: `Regional Pokédex data for ${formatName(region)}.`,
  };
}

export default async function RegionDetailPage({ params }: PageProps) {
  const { region } = await params;
  const detail = await getRegionDetail(region).catch(() => null);

  if (!detail) {
    notFound();
  }

  return (
    <div className="pb-16">
      <PageHeader
        title={`${detail.displayName} Region`}
        description={`Main generation: ${detail.mainGeneration}. Regional data can vary because PokeAPI exposes some maps more completely than others.`}
      />
      <section className="mx-auto mt-8 grid w-full max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <Card
          className="tactile-card border-[var(--pokedex-ink)]/12"
          style={{
            background:
              `linear-gradient(140deg, ${detail.accent} 0%, #fff0bf 44%, #fffdf5 100%)`,
          }}
        >
          <CardHeader>
            <CardDescription className="font-mono text-xs font-black uppercase text-[var(--pokedex-ink)]/58">
              map cartridge
            </CardDescription>
            <CardTitle className="flex items-center gap-3 text-3xl font-black">
              <MapPinned aria-hidden="true" className="size-7" />
              {detail.displayName}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-2 gap-3 font-mono text-xs font-black uppercase">
              <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-white/58 p-3">
                <span className="block text-xl text-[var(--pokedex-ink)]">
                  {detail.pokedexes.length}
                </span>
                pokédex files
              </div>
              <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-white/58 p-3">
                <span className="block text-xl text-[var(--pokedex-ink)]">
                  {detail.versionGroups.length}
                </span>
                versions
              </div>
            </div>
            <div>
              <p className="mb-2 font-mono text-xs font-black uppercase text-muted-foreground">
                Pokédex files
              </p>
              <div className="flex flex-wrap gap-2">
                {detail.pokedexes.length ? (
                  detail.pokedexes.map((pokedex) => (
                    <span
                      key={pokedex.name}
                      className="rounded-[6px] border border-[var(--pokedex-ink)]/12 bg-white/68 px-2 py-1 text-sm font-bold"
                    >
                      {formatName(pokedex.name)}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-muted-foreground">
                    No Pokédex file listed by PokeAPI.
                  </span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] p-4">
          <div className="mb-4">
            <h2 className="text-2xl font-black text-[var(--pokedex-ink)]">
              Regional roster
            </h2>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              Showing the first {detail.pokemon.length} entries available from
              the selected regional Pokédex.
            </p>
          </div>
          {detail.pokemon.length ? (
            <PokemonGrid pokemon={detail.pokemon} />
          ) : (
            <div className="grid min-h-72 place-items-center rounded-[8px] border border-dashed border-[var(--pokedex-ink)]/18 bg-white/52 p-6 text-center">
              <div className="max-w-md">
                <AlertTriangle
                  aria-hidden="true"
                  className="mx-auto mb-3 size-8 text-[var(--pokedex-red)]"
                />
                <h3 className="text-xl font-black">Region file is thin</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  PokeAPI has region metadata here, but no usable regional
                  Pokémon entries were exposed for this map. The console keeps
                  the page useful instead of pretending the data exists.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
