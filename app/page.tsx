import { HomePageClient } from "@/components/home-page-client";
import { getPokemonDetail, getPopularPokemon } from "@/lib/pokeapi";

export default async function Home() {
  const [popular, featured] = await Promise.all([
    getPopularPokemon(),
    getPokemonDetail("pikachu"),
  ]);

  return <HomePageClient popular={popular} featured={featured} />;
}
