"use client";

import { Heart } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "pokedex:favorites:v1";

function readFavorites() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value ? (JSON.parse(value) as string[]) : [];
  } catch {
    return [];
  }
}

function writeFavorites(names: string[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(names));
  window.dispatchEvent(new CustomEvent("pokedex:favorites"));
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      setFavorites(readFavorites());
      setReady(true);
    };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("pokedex:favorites", sync);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pokedex:favorites", sync);
    };
  }, []);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const toggleFavorite = useCallback(
    (name: string) => {
      const normalized = name.toLowerCase();
      const next = favoriteSet.has(normalized)
        ? favorites.filter((item) => item !== normalized)
        : [...favorites, normalized];

      writeFavorites(next);
      setFavorites(next);
    },
    [favoriteSet, favorites]
  );

  const removeFavorite = useCallback(
    (name: string) => {
      const normalized = name.toLowerCase();
      const next = favorites.filter((item) => item !== normalized);
      writeFavorites(next);
      setFavorites(next);
    },
    [favorites]
  );

  return {
    ready,
    favorites,
    favoriteSet,
    toggleFavorite,
    removeFavorite,
    isFavorite: (name: string) => favoriteSet.has(name.toLowerCase()),
  };
}

export function FavoriteButton({
  name,
  label = false,
  className,
}: {
  name: string;
  label?: boolean;
  className?: string;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(name);

  return (
    <Button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      variant={active ? "default" : "outline"}
      size={label ? "default" : "icon-sm"}
      className={cn(
        active &&
          "bg-[var(--pokedex-red)] text-[var(--pokedex-paper)] hover:bg-[var(--pokedex-red-dark)]",
        className
      )}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(name);
      }}
    >
      <Heart data-icon={label ? "inline-start" : undefined} />
      {label ? (active ? "Favorited" : "Favorite") : null}
    </Button>
  );
}
