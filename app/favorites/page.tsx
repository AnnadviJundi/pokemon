import { FavoritesPageClient } from "@/components/favorites-page-client";

export const metadata = {
  title: "Favorites | Pokédex Console",
  description: "Your locally saved Pokémon favorites.",
};

export default function FavoritesPage() {
  return <FavoritesPageClient />;
}
