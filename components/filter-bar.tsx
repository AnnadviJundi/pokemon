"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TYPE_META, TYPE_ORDER, formatName } from "@/lib/pokeapi";
import { cn } from "@/lib/utils";
import type { PokemonRarityFilter } from "@/types/pokemon";

const REGIONS = [
  "kanto",
  "johto",
  "hoenn",
  "sinnoh",
  "unova",
  "kalos",
  "alola",
  "galar",
  "hisui",
  "paldea",
];

export function FilterBar({
  type,
  region,
  rarity,
  onTypeChange,
  onRegionChange,
  onRarityChange,
  onReset,
}: {
  type: string;
  region: string;
  rarity: PokemonRarityFilter;
  onTypeChange: (type: string) => void;
  onRegionChange: (region: string) => void;
  onRarityChange: (rarity: PokemonRarityFilter) => void;
  onReset: () => void;
}) {
  return (
    <div className="grid gap-4 rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] p-3 shadow-[inset_0_1px_0_rgb(255_255_255_/_80%)]">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs font-black uppercase text-muted-foreground">
          Filter panel
        </p>
        <Button variant="outline" size="sm" type="button" onClick={onReset}>
          <RotateCcw data-icon="inline-start" />
          Reset
        </Button>
      </div>
      <div className="grid gap-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          <FilterPill active={rarity === "all"} onClick={() => onRarityChange("all")}>
            All
          </FilterPill>
          <FilterPill
            active={rarity === "legendary"}
            onClick={() => onRarityChange("legendary")}
            style={
              {
                "--pill-color": "#ffd351",
                "--pill-border": "#d92532",
                "--pill-text": "#4a130e",
              } as React.CSSProperties
            }
          >
            Legendary
          </FilterPill>
          <FilterPill
            active={rarity === "mythical"}
            onClick={() => onRarityChange("mythical")}
            style={
              {
                "--pill-color": "#8f5cff",
                "--pill-border": "#4a2c8a",
                "--pill-text": "#fff7ff",
              } as React.CSSProperties
            }
          >
            Mythical
          </FilterPill>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <FilterPill active={type === "all"} onClick={() => onTypeChange("all")}>
            All types
          </FilterPill>
          {TYPE_ORDER.map((item) => {
            const meta = TYPE_META[item];
            return (
              <FilterPill
                key={item}
                active={type === item}
                onClick={() => onTypeChange(item)}
                style={{
                  "--pill-color": meta.bg,
                  "--pill-border": meta.border,
                  "--pill-text": meta.fg,
                } as React.CSSProperties}
              >
                {meta.label}
              </FilterPill>
            );
          })}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <FilterPill
            active={region === "all"}
            onClick={() => onRegionChange("all")}
          >
            All regions
          </FilterPill>
          {REGIONS.map((item) => (
            <FilterPill
              key={item}
              active={region === item}
              onClick={() => onRegionChange(item)}
            >
              {formatName(item)}
            </FilterPill>
          ))}
        </div>
      </div>
    </div>
  );
}

function FilterPill({
  active,
  children,
  className,
  style,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      className={cn(
        "h-8 shrink-0 rounded-[8px] border px-3 font-mono text-xs font-black uppercase transition-all",
        active
          ? "border-[var(--pill-border,var(--pokedex-ink))] bg-[var(--pill-color,var(--pokedex-yellow))] text-[var(--pill-text,var(--pokedex-ink))] shadow-[0_2px_0_var(--pokedex-ink)]"
          : "border-[var(--pokedex-ink)]/12 bg-white/70 text-muted-foreground hover:-translate-y-0.5 hover:text-foreground",
        className
      )}
    >
      {children}
    </button>
  );
}
