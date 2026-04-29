import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { TypeBadge } from "@/components/type-badge";
import { TYPE_META, formatName, getType, getTypes } from "@/lib/pokeapi";
import type { PokemonTypeName } from "@/types/pokemon";

export const metadata = {
  title: "Types | Pokédex Console",
  description: "Explore Pokémon type colors, matchups, and type-based lists.",
};

export default async function TypesPage() {
  const types = await getTypes();
  const details = await Promise.all(types.map((type) => getType(type)));

  return (
    <div className="pb-16">
      <PageHeader
        title="Types"
        description="Every type behaves like a different cartridge: color, matchup logic, and a roster to scan."
      />
      <section className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {details.map((type, index) => {
          const meta = TYPE_META[type.name as PokemonTypeName] ?? TYPE_META.unknown;
          const large = index % 7 === 0 || index % 7 === 4;

          return (
            <Link
              key={type.name}
              href={`/types/${type.name}`}
              className={large ? "lg:col-span-2" : ""}
            >
              <Card
                className="tactile-card h-full border-[var(--pokedex-ink)]/12 p-0 transition-transform hover:-translate-y-1"
                style={{
                  background:
                    `linear-gradient(135deg, ${meta.bg} 0%, ${meta.glow} 42%, #fffdf5 100%)`,
                }}
              >
                <CardHeader className="pt-5">
                  <CardDescription className="font-mono text-xs font-black uppercase text-[var(--pokedex-ink)]/58">
                    type module
                  </CardDescription>
                  <CardTitle className="text-3xl font-black text-[var(--pokedex-ink)]">
                    {formatName(type.name)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <TypeBadge type={type.name as PokemonTypeName} className="w-fit" />
                  <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs font-black uppercase">
                    <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-white/58 p-3">
                      <span className="block text-lg text-[var(--pokedex-ink)]">
                        {type.pokemon.length}
                      </span>
                      roster
                    </div>
                    <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-white/58 p-3">
                      <span className="block text-lg text-[var(--pokedex-ink)]">
                        {type.damage_relations.double_damage_to.length}
                      </span>
                      strong
                    </div>
                    <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-white/58 p-3">
                      <span className="block text-lg text-[var(--pokedex-ink)]">
                        {type.damage_relations.double_damage_from.length}
                      </span>
                      weak
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-between border-[var(--pokedex-ink)]/10 bg-white/32">
                  <span className="font-mono text-xs font-black uppercase text-[var(--pokedex-ink)]/65">
                    open matchup
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </CardFooter>
              </Card>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
