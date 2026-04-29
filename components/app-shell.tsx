"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Heart,
  Info,
  Map,
  RadioTower,
  Shapes,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/pokedex", label: "Pokédex", icon: RadioTower },
  { href: "/types", label: "Types", icon: Shapes },
  { href: "/regions", label: "Regions", icon: Map },
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/compare", label: "Compare", icon: BarChart3 },
  { href: "/about", label: "About", icon: Info },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-[var(--pokedex-ink)]/10 bg-[var(--pokedex-paper)]/92 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="relative grid size-11 place-items-center rounded-[8px] border-2 border-[var(--pokedex-ink)]/80 bg-[var(--pokedex-red)] text-[var(--pokedex-paper)] shadow-[inset_0_2px_0_rgb(255_255_255_/_28%)]">
              <Sparkles aria-hidden="true" className="size-5" />
              <span className="absolute -right-1 -top-1 size-3 rounded-full border border-[var(--pokedex-ink)]/50 bg-[var(--pokedex-yellow)]" />
            </span>
            <span className="flex flex-col">
              <span className="text-lg font-black leading-none text-[var(--pokedex-ink)]">
                Pokédex
              </span>
              <span className="font-mono text-[0.68rem] uppercase leading-none text-muted-foreground">
                field console
              </span>
            </span>
          </Link>
          <nav className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-2 rounded-[8px] border px-3 text-sm font-semibold transition-all",
                    active
                      ? "border-[var(--pokedex-ink)] bg-[var(--pokedex-yellow)] text-[var(--pokedex-ink)] shadow-[0_3px_0_var(--pokedex-ink)]"
                      : "border-[var(--pokedex-ink)]/14 bg-white/70 text-muted-foreground hover:-translate-y-0.5 hover:border-[var(--pokedex-ink)]/35 hover:text-foreground"
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
