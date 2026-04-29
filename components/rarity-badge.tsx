import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PokemonSummary } from "@/types/pokemon";

type RarityKind = "legendary" | "mythical";

const RARITY_META: Record<
  RarityKind,
  {
    label: string;
    bg: string;
    fg: string;
    border: string;
  }
> = {
  legendary: {
    label: "Legendary",
    bg: "#ffd351",
    fg: "#4a130e",
    border: "#d92532",
  },
  mythical: {
    label: "Mythical",
    bg: "#8f5cff",
    fg: "#fff7ff",
    border: "#4a2c8a",
  },
};

export function RarityBadge({
  rarity,
  className,
}: {
  rarity: RarityKind;
  className?: string;
}) {
  const meta = RARITY_META[rarity];

  return (
    <Badge
      className={cn(
        "rounded-[6px] border px-2.5 py-1 font-mono text-[0.7rem] font-black uppercase shadow-[inset_0_1px_0_rgb(255_255_255_/_38%)]",
        className
      )}
      style={{
        backgroundColor: meta.bg,
        borderColor: meta.border,
        color: meta.fg,
      }}
    >
      {meta.label}
    </Badge>
  );
}

export function PokemonRarityBadges({
  pokemon,
  className,
}: {
  pokemon: Pick<PokemonSummary, "isLegendary" | "isMythical">;
  className?: string;
}) {
  if (!pokemon.isLegendary && !pokemon.isMythical) {
    return null;
  }

  return (
    <>
      {pokemon.isLegendary ? (
        <RarityBadge rarity="legendary" className={className} />
      ) : null}
      {pokemon.isMythical ? (
        <RarityBadge rarity="mythical" className={className} />
      ) : null}
    </>
  );
}
