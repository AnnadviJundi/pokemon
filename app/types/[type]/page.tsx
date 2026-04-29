import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { TypeDetailGrid } from "@/components/type-detail-grid";
import { TypeBadge } from "@/components/type-badge";
import { TYPE_META, formatName, getType } from "@/lib/pokeapi";
import type { PokemonTypeName } from "@/types/pokemon";

type PageProps = {
  params: Promise<{
    type: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { type } = await params;

  return {
    title: `${formatName(type)} Type | Pokédex Console`,
    description: `Pokémon type matchups and roster for ${formatName(type)}.`,
  };
}

export default async function TypeDetailPage({ params }: PageProps) {
  const { type } = await params;
  const detail = await getType(type).catch(() => null);

  if (!detail) {
    notFound();
  }

  const typeName = detail.name as PokemonTypeName;
  const meta = TYPE_META[typeName] ?? TYPE_META.unknown;

  return (
    <div className="pb-16">
      <PageHeader
        title={`${formatName(type)} Type`}
        description="Matchups first, roster second, so the important battle context stays readable."
        action={<TypeBadge type={typeName} />}
      />
      <section className="mx-auto mt-8 grid w-full max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <Card
          className="tactile-card border-[var(--pokedex-ink)]/12"
          style={{
            background:
              `linear-gradient(140deg, ${meta.glow} 0%, #fffdf5 48%, ${meta.bg} 100%)`,
          }}
        >
          <CardHeader>
            <CardTitle className="text-2xl font-black">Damage relations</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Relation title="Strong against" items={detail.damage_relations.double_damage_to} />
            <Relation title="Weak against" items={detail.damage_relations.double_damage_from} />
            <Relation title="Resists" items={detail.damage_relations.half_damage_from} />
            <Relation title="No effect from" items={detail.damage_relations.no_damage_from} />
          </CardContent>
        </Card>
        <div className="rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] p-4">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-[var(--pokedex-ink)]">
                {formatName(type)} roster
              </h2>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {detail.pokemon.length} Pokémon recorded by this module.
              </p>
            </div>
          </div>
          <TypeDetailGrid type={type} />
        </div>
      </section>
    </div>
  );
}

function Relation({
  title,
  items,
}: {
  title: string;
  items: Array<{ name: string; url: string }>;
}) {
  const filtered = items.filter((item) => item.name in TYPE_META);

  return (
    <div className="rounded-[8px] border border-[var(--pokedex-ink)]/10 bg-white/52 p-3">
      <p className="mb-2 font-mono text-xs font-black uppercase text-muted-foreground">
        {title}
      </p>
      {filtered.length ? (
        <div className="flex flex-wrap gap-2">
          {filtered.map((item) => (
            <TypeBadge key={item.name} type={item.name as PokemonTypeName} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">None in the current chart.</p>
      )}
    </div>
  );
}
