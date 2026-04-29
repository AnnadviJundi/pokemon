import { PokedexPageClient } from "@/components/pokedex-page-client";

export const metadata = {
  title: "Pokédex | Pokédex Console",
  description: "Search, filter, and scan Pokémon from the PokeAPI index.",
};

export default function PokedexPage() {
  return <PokedexPageClient />;
}
