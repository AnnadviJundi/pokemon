import { Badge } from "@/components/ui/badge";
import { TYPE_META } from "@/lib/pokeapi";
import { cn } from "@/lib/utils";
import type { PokemonTypeName } from "@/types/pokemon";

export function TypeBadge({
  type,
  className,
}: {
  type: PokemonTypeName;
  className?: string;
}) {
  const meta = TYPE_META[type] ?? TYPE_META.unknown;

  return (
    <Badge
      className={cn(
        "rounded-[6px] border px-2.5 py-1 font-mono text-[0.7rem] font-black uppercase shadow-[inset_0_1px_0_rgb(255_255_255_/_35%)]",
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
