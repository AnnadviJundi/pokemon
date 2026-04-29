"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { PokemonStat } from "@/types/pokemon";

const STAT_LABELS: Record<PokemonStat["name"], string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

export function StatBar({
  stat,
  max = 180,
  compact = false,
}: {
  stat: PokemonStat;
  max?: number;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const width = Math.min(100, Math.round((stat.value / max) * 100));
  const urgent = stat.value >= 110;

  return (
    <div className={cn("grid gap-1", compact ? "text-xs" : "text-sm")}>
      <div className="flex items-center justify-between gap-3 font-mono">
        <span className="font-bold text-muted-foreground">
          {STAT_LABELS[stat.name]}
        </span>
        <span className="tabular-nums font-black text-[var(--pokedex-ink)]">
          {stat.value}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-[6px] border border-[var(--pokedex-ink)]/15 bg-[var(--pokedex-ink)]/8">
        <motion.div
          className={cn(
            "h-full rounded-[6px]",
            urgent
              ? "bg-[var(--pokedex-red)]"
              : "bg-[var(--pokedex-blue)]"
          )}
          initial={{ width: reduceMotion ? `${width}%` : 0 }}
          whileInView={{ width: `${width}%` }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
