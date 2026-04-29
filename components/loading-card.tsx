import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function LoadingCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "tactile-card grid min-h-64 gap-4 rounded-[8px] border border-[var(--pokedex-ink)]/10 bg-[var(--pokedex-paper)] p-4",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-16 rounded-[6px]" />
        <Skeleton className="size-8 rounded-[8px]" />
      </div>
      <Skeleton className="mx-auto size-32 rounded-[8px]" />
      <div className="grid gap-2">
        <Skeleton className="h-5 w-2/3 rounded-[6px]" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-16 rounded-[6px]" />
          <Skeleton className="h-6 w-20 rounded-[6px]" />
        </div>
      </div>
    </div>
  );
}
