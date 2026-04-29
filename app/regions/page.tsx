import Link from "next/link";
import { ArrowUpRight, MapPinned } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { getRegions } from "@/lib/pokeapi";

export const metadata = {
  title: "Regions | Pokédex Console",
  description: "Explore Pokémon regions and regional Pokédex data.",
};

export default async function RegionsPage() {
  const regions = await getRegions();

  return (
    <div className="pb-16">
      <PageHeader
        title="Regions"
        description="A travel tray for Kanto, Johto, Hoenn, and the rest of the map data exposed by PokeAPI."
      />
      <section className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {regions.map((region, index) => (
          <Link
            key={region.name}
            href={`/regions/${region.name}`}
            className={index % 5 === 0 ? "lg:col-span-2" : ""}
          >
            <Card
              className="tactile-card h-full border-[var(--pokedex-ink)]/12 p-0 transition-transform hover:-translate-y-1"
              style={{
                background:
                  `linear-gradient(135deg, ${region.accent} 0%, #fff0bf 48%, #fffdf5 100%)`,
              }}
            >
              <CardHeader className="pt-5">
                <CardDescription className="font-mono text-xs font-black uppercase text-[var(--pokedex-ink)]/58">
                  region map
                </CardDescription>
                <CardTitle className="flex items-center gap-3 text-3xl font-black text-[var(--pokedex-ink)]">
                  <MapPinned aria-hidden="true" className="size-7" />
                  {region.displayName}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs font-black uppercase">
                  <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-white/58 p-3">
                    <span className="block text-lg text-[var(--pokedex-ink)]">
                      {region.pokedexCount}
                    </span>
                    dex
                  </div>
                  <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-white/58 p-3">
                    <span className="block text-lg text-[var(--pokedex-ink)]">
                      {region.locationCount}
                    </span>
                    sites
                  </div>
                  <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-white/58 p-3">
                    <span className="block text-sm text-[var(--pokedex-ink)]">
                      {region.generation.replace("Generation ", "Gen ")}
                    </span>
                    era
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-between border-[var(--pokedex-ink)]/10 bg-white/32">
                <span className="font-mono text-xs font-black uppercase text-[var(--pokedex-ink)]/65">
                  open region
                </span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </CardFooter>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
