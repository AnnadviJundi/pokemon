export type PokemonTypeName =
  | "normal"
  | "fire"
  | "water"
  | "electric"
  | "grass"
  | "ice"
  | "fighting"
  | "poison"
  | "ground"
  | "flying"
  | "psychic"
  | "bug"
  | "rock"
  | "ghost"
  | "dragon"
  | "dark"
  | "steel"
  | "fairy"
  | "stellar"
  | "unknown"
  | "shadow";

export type PokemonStatName =
  | "hp"
  | "attack"
  | "defense"
  | "special-attack"
  | "special-defense"
  | "speed";

export type NamedResource = {
  name: string;
  url: string;
};

export type PokemonStat = {
  name: PokemonStatName;
  value: number;
};

export type PokemonRarityFilter = "all" | "legendary" | "mythical";

export type PokemonSummary = {
  id: number;
  name: string;
  speciesName: string;
  image: string;
  sprite: string;
  types: PokemonTypeName[];
  height: number;
  weight: number;
  stats: PokemonStat[];
  abilities: string[];
  isLegendary: boolean;
  isMythical: boolean;
};

export type EvolutionNode = {
  id: number;
  name: string;
  image: string;
  trigger?: string;
  minLevel?: number | null;
  evolvesTo: EvolutionNode[];
};

export type PokemonDetail = PokemonSummary & {
  description: string;
  genus: string;
  habitat?: string;
  color?: string;
  evolution: EvolutionNode | null;
  weaknesses: PokemonTypeName[];
};

export type PokemonPage = {
  items: PokemonSummary[];
  nextOffset: number | null;
  total: number;
};

export type RegionSummary = {
  name: string;
  displayName: string;
  generation: string;
  pokedexCount: number;
  locationCount: number;
  accent: string;
};

export type RegionDetail = RegionSummary & {
  mainGeneration: string;
  pokedexes: NamedResource[];
  versionGroups: NamedResource[];
  pokemon: PokemonSummary[];
};
