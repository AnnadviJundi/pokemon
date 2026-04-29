"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { formatName, formatPokemonId } from "@/lib/pokeapi";
import type { EvolutionNode } from "@/types/pokemon";

export function EvolutionChain({ evolution }: { evolution: EvolutionNode | null }) {
  const reduceMotion = useReducedMotion();
  const flattened = evolution ? flattenEvolution(evolution) : [];

  if (flattened.length === 0) {
    return (
      <p className="rounded-[8px] border border-dashed border-[var(--pokedex-ink)]/18 bg-white/60 p-4 text-sm text-muted-foreground">
        Evolution data is still being decoded for this Pokémon.
      </p>
    );
  }

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {flattened.map((node, index) => (
        <div key={`${node.name}-${index}`} className="flex shrink-0 items-center gap-3">
          {index > 0 ? (
            <ChevronRight aria-hidden="true" className="size-5 text-muted-foreground" />
          ) : null}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Link
              href={`/pokemon/${node.name}`}
              className="grid min-w-36 gap-2 rounded-[8px] border border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)] p-3 text-center transition-transform hover:-translate-y-1"
            >
              <span className="font-mono text-xs font-black text-muted-foreground">
                {formatPokemonId(node.id)}
              </span>
              <span className="grid h-24 place-items-center">
                <Image
                  src={node.image}
                  alt={formatName(node.name)}
                  width={88}
                  height={88}
                  className="size-[5.5rem] object-contain drop-shadow-[0_10px_12px_rgb(28_24_32_/_18%)]"
                />
              </span>
              <span className="font-bold text-[var(--pokedex-ink)]">
                {formatName(node.name)}
              </span>
              {node.minLevel ? (
                <span className="font-mono text-[0.68rem] text-muted-foreground">
                  Lv. {node.minLevel}
                </span>
              ) : null}
            </Link>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

function flattenEvolution(node: EvolutionNode): EvolutionNode[] {
  return [node, ...node.evolvesTo.flatMap(flattenEvolution)];
}
