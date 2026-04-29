import Link from "next/link";
import { Code2, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "About | Pokédex Console",
  description: "Project notes and credits for the Pokédex Console.",
};

export default function AboutPage() {
  return (
    <div className="pb-16">
      <PageHeader
        title="About"
        description="Built as a portfolio-grade Pokédex: fast data flow, tactile UI, and playful motion without turning into a template."
      />
      <section className="mx-auto mt-8 grid w-full max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <Card className="tactile-card border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl font-black">
              <Sparkles aria-hidden="true" className="size-6 text-[var(--pokedex-red)]" />
              Project notes
            </CardTitle>
            <CardDescription>
              The app uses PokeAPI as the source of truth and keeps interaction
              paths short: search, scan, save, compare.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 text-sm leading-7 text-muted-foreground">
            <p>
              The interface borrows from the original Pokédex device idea:
              red shell panels, blue scanner screens, yellow physical accents,
              type cartridges, and tactile hover feedback.
            </p>
            <p>
              Data fetching is split between cached server rendering for detail
              pages and TanStack Query for client flows like infinite scroll,
              favorites, and compare.
            </p>
          </CardContent>
        </Card>
        <Card className="tactile-card border-[var(--pokedex-ink)]/12 bg-[var(--pokedex-paper)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl font-black">
              <Code2 aria-hidden="true" className="size-6 text-[var(--pokedex-blue)]" />
              Credits
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm font-medium leading-7">
            <p>
              Pokémon data and sprites are provided by{" "}
              <Link
                href="https://pokeapi.co/"
                className="font-black text-[var(--pokedex-red)] underline underline-offset-4"
              >
                PokeAPI
              </Link>
              .
            </p>
            <p>
              Pokémon and Pokémon character names are trademarks of Nintendo,
              Game Freak, and The Pokémon Company.
            </p>
            <div className="grid gap-2 rounded-[8px] border border-[var(--pokedex-ink)]/10 bg-white/60 p-3 font-mono text-xs font-black uppercase text-muted-foreground">
              <span>Next.js App Router</span>
              <span>TypeScript</span>
              <span>Tailwind CSS + shadcn/ui</span>
              <span>TanStack Query</span>
              <span>Framer Motion</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
