import type {
  EvolutionNode,
  NamedResource,
  PokemonDetail,
  PokemonPage,
  PokemonRarityFilter,
  PokemonStat,
  PokemonSummary,
  PokemonTypeName,
  RegionDetail,
  RegionSummary,
} from "@/types/pokemon";

const API_BASE = "https://pokeapi.co/api/v2";
export const POKEMON_PAGE_SIZE = 24;

type NextFetchInit = RequestInit & {
  next?: {
    revalidate?: number;
  };
};

type ListResponse<T = NamedResource> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

type PokemonApi = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: Array<{
    slot: number;
    type: NamedResource;
  }>;
  stats: Array<{
    base_stat: number;
    stat: NamedResource;
  }>;
  abilities: Array<{
    ability: NamedResource;
  }>;
  species: NamedResource;
};

type PokemonSpeciesApi = {
  id: number;
  name: string;
  is_legendary: boolean;
  is_mythical: boolean;
  color: NamedResource | null;
  habitat: NamedResource | null;
  evolution_chain: {
    url: string;
  } | null;
  flavor_text_entries: Array<{
    flavor_text: string;
    language: NamedResource;
  }>;
  genera: Array<{
    genus: string;
    language: NamedResource;
  }>;
  varieties: Array<{
    is_default: boolean;
    pokemon: NamedResource;
  }>;
};

type EvolutionApi = {
  chain: EvolutionChainLink;
};

type EvolutionChainLink = {
  species: NamedResource;
  evolution_details: Array<{
    min_level: number | null;
    trigger: NamedResource | null;
  }>;
  evolves_to: EvolutionChainLink[];
};

type TypeApi = {
  id: number;
  name: PokemonTypeName;
  damage_relations: {
    double_damage_from: NamedResource[];
    half_damage_from: NamedResource[];
    no_damage_from: NamedResource[];
    double_damage_to: NamedResource[];
    half_damage_to: NamedResource[];
    no_damage_to: NamedResource[];
  };
  pokemon: Array<{
    pokemon: NamedResource;
  }>;
};

type RegionApi = {
  id: number;
  name: string;
  main_generation: NamedResource | null;
  pokedexes: NamedResource[];
  locations: NamedResource[];
  version_groups: NamedResource[];
};

type PokedexApi = {
  pokemon_entries: Array<{
    entry_number: number;
    pokemon_species: NamedResource;
  }>;
};

export const TYPE_ORDER: PokemonTypeName[] = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
  "stellar",
];

export const TYPE_META: Record<
  PokemonTypeName,
  {
    label: string;
    fg: string;
    bg: string;
    border: string;
    glow: string;
  }
> = {
  normal: {
    label: "Normal",
    fg: "#2f3228",
    bg: "#d8d1b0",
    border: "#aaa174",
    glow: "#f0e8bf",
  },
  fire: {
    label: "Fire",
    fg: "#3b130b",
    bg: "#ff8a35",
    border: "#d75321",
    glow: "#ffd05f",
  },
  water: {
    label: "Water",
    fg: "#061e38",
    bg: "#58a9f6",
    border: "#216fc4",
    glow: "#a8e4ff",
  },
  electric: {
    label: "Electric",
    fg: "#302400",
    bg: "#ffd94a",
    border: "#e8a900",
    glow: "#fff39b",
  },
  grass: {
    label: "Grass",
    fg: "#082410",
    bg: "#7bcf5a",
    border: "#3d9c3a",
    glow: "#bff2a6",
  },
  ice: {
    label: "Ice",
    fg: "#062c33",
    bg: "#8de7ed",
    border: "#46b7c2",
    glow: "#d6fbff",
  },
  fighting: {
    label: "Fighting",
    fg: "#fff8ef",
    bg: "#c84d3c",
    border: "#8f281d",
    glow: "#ffac7a",
  },
  poison: {
    label: "Poison",
    fg: "#fff7ff",
    bg: "#a85dc9",
    border: "#70338d",
    glow: "#dfb1ff",
  },
  ground: {
    label: "Ground",
    fg: "#281806",
    bg: "#d4a15f",
    border: "#986833",
    glow: "#efcf91",
  },
  flying: {
    label: "Flying",
    fg: "#111a37",
    bg: "#9fb7f5",
    border: "#6079cf",
    glow: "#d9e4ff",
  },
  psychic: {
    label: "Psychic",
    fg: "#3b1020",
    bg: "#ff75a2",
    border: "#d63d76",
    glow: "#ffc1d4",
  },
  bug: {
    label: "Bug",
    fg: "#162000",
    bg: "#a8c83b",
    border: "#728f1c",
    glow: "#dded81",
  },
  rock: {
    label: "Rock",
    fg: "#231a08",
    bg: "#bda45c",
    border: "#836e2f",
    glow: "#e7d38b",
  },
  ghost: {
    label: "Ghost",
    fg: "#fbf7ff",
    bg: "#725aa8",
    border: "#46316d",
    glow: "#b7a3ef",
  },
  dragon: {
    label: "Dragon",
    fg: "#f9f6ff",
    bg: "#6e69d9",
    border: "#3b3c9d",
    glow: "#b8b3ff",
  },
  dark: {
    label: "Dark",
    fg: "#faf4ed",
    bg: "#5c4d44",
    border: "#342a25",
    glow: "#a58c7f",
  },
  steel: {
    label: "Steel",
    fg: "#101b24",
    bg: "#b8c5d1",
    border: "#7e8d9c",
    glow: "#edf5ff",
  },
  fairy: {
    label: "Fairy",
    fg: "#351223",
    bg: "#f3a4d8",
    border: "#c865a7",
    glow: "#ffd8ef",
  },
  stellar: {
    label: "Stellar",
    fg: "#061c22",
    bg: "#8df2d1",
    border: "#2aa895",
    glow: "#e8fff8",
  },
  unknown: {
    label: "Unknown",
    fg: "#101010",
    bg: "#d7d7d7",
    border: "#9f9f9f",
    glow: "#f3f3f3",
  },
  shadow: {
    label: "Shadow",
    fg: "#f8f4ff",
    bg: "#4d375f",
    border: "#2a1938",
    glow: "#9672b2",
  },
};

const REGION_ACCENTS: Record<string, string> = {
  kanto: "#e63946",
  johto: "#f2c94c",
  hoenn: "#2f80ed",
  sinnoh: "#7c5cff",
  unova: "#111827",
  kalos: "#ff7ab6",
  alola: "#00a896",
  galar: "#c1121f",
  hisui: "#6d8a96",
  paldea: "#ffb703",
};

const allPokemonCache = new Map<string, NamedResource[]>();
const allSpeciesCache = new Map<string, Promise<NamedResource[]>>();
const speciesDetailCache = new Map<string, Promise<PokemonSpeciesApi>>();
const specialPokemonResourceCache = new Map<
  PokemonRarityFilter,
  Promise<NamedResource[]>
>();
const typePokemonCache = new Map<string, NamedResource[]>();
const regionPokemonCache = new Map<string, string[]>();

export function formatName(name: string) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function normalizePokemonName(name: string) {
  return name.trim().toLowerCase().replace(/\s+/g, "-");
}

export function formatPokemonId(id: number) {
  return `#${id.toString().padStart(4, "0")}`;
}

export function getPokemonIdFromUrl(url: string) {
  const match = url.match(/\/(?:pokemon|pokemon-species)\/(\d+)\/?$/);
  return match ? Number(match[1]) : 0;
}

export function getPokemonImage(id: number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function getPokemonSprite(id: number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export async function pokeFetch<T>(
  pathOrUrl: string,
  init: NextFetchInit = {}
): Promise<T> {
  const url = pathOrUrl.startsWith("http")
    ? pathOrUrl
    : `${API_BASE}${pathOrUrl}`;
  const response = await fetch(url, {
    ...init,
    next: {
      revalidate: 60 * 60 * 24,
      ...init.next,
    },
  });

  if (!response.ok) {
    throw new Error(`PokeAPI request failed: ${response.status} ${url}`);
  }

  return response.json() as Promise<T>;
}

export async function getPokemon(nameOrId: string | number) {
  return pokeFetch<PokemonApi>(
    `/pokemon/${normalizePokemonName(String(nameOrId))}`
  );
}

export async function getPokemonSpecies(nameOrId: string | number) {
  const rawKey = String(nameOrId);
  const key = rawKey.startsWith("http")
    ? rawKey
    : normalizePokemonName(rawKey);
  const cached = speciesDetailCache.get(key);

  if (cached) {
    return cached;
  }

  const promise = pokeFetch<PokemonSpeciesApi>(
    rawKey.startsWith("http") ? rawKey : `/pokemon-species/${key}`
  );
  speciesDetailCache.set(key, promise);
  return promise;
}

export async function getPokemonList(offset = 0, limit = POKEMON_PAGE_SIZE) {
  return pokeFetch<ListResponse>(
    `/pokemon?offset=${offset}&limit=${limit}`
  );
}

export async function getAllPokemonResources() {
  const cacheKey = "all";
  const cached = allPokemonCache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const list = await pokeFetch<ListResponse>("/pokemon?offset=0&limit=1302");
  allPokemonCache.set(cacheKey, list.results);
  return list.results;
}

export async function getAllSpeciesResources() {
  const cacheKey = "all";
  const cached = allSpeciesCache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const promise = pokeFetch<ListResponse>(
    "/pokemon-species?offset=0&limit=2000"
  ).then((list) => list.results);
  allSpeciesCache.set(cacheKey, promise);
  return promise;
}

export async function getPokemonSummary(nameOrId: string | number) {
  const pokemon = await getPokemon(nameOrId);
  const species = await getPokemonSpecies(pokemon.species.name);
  return toPokemonSummary(pokemon, species);
}

export async function getPokemonSummaries(namesOrIds: Array<string | number>) {
  const unique = Array.from(new Set(namesOrIds.map(String)));
  return Promise.all(unique.map((nameOrId) => getPokemonSummary(nameOrId)));
}

export async function getPopularPokemon() {
  return getPokemonSummaries([
    "pikachu",
    "charizard",
    "bulbasaur",
    "squirtle",
    "gengar",
    "eevee",
    "lucario",
    "mewtwo",
  ]);
}

export async function getFilteredPokemonPage({
  offset = 0,
  limit = POKEMON_PAGE_SIZE,
  search = "",
  type = "all",
  region = "all",
  rarity = "all",
}: {
  offset?: number;
  limit?: number;
  search?: string;
  type?: string;
  region?: string;
  rarity?: PokemonRarityFilter;
}): Promise<PokemonPage> {
  const normalizedSearch = normalizePokemonName(search);
  const hasFilters =
    normalizedSearch.length > 0 ||
    type !== "all" ||
    region !== "all" ||
    rarity !== "all";

  if (!hasFilters) {
    const page = await getPokemonList(offset, limit);
    const items = await getPokemonSummaries(
      page.results.map((resource) => resource.name)
    );

    return {
      items,
      nextOffset: page.next ? offset + limit : null,
      total: page.count,
    };
  }

  let candidates =
    rarity === "all"
      ? await getAllPokemonResources()
      : await getSpecialPokemonResources(rarity);

  if (normalizedSearch) {
    candidates = candidates.filter((pokemon) =>
      pokemon.name.includes(normalizedSearch)
    );
  }

  if (type !== "all") {
    const typeNames = new Set(
      (await getTypePokemonResources(type as PokemonTypeName)).map(
        (pokemon) => pokemon.name
      )
    );
    candidates = candidates.filter((pokemon) => typeNames.has(pokemon.name));
  }

  if (region !== "all") {
    const regionNames = new Set(await getRegionPokemonNames(region));
    candidates = candidates.filter((pokemon) => regionNames.has(pokemon.name));
  }

  candidates = candidates.slice().sort(
    (a, b) => getPokemonIdFromUrl(a.url) - getPokemonIdFromUrl(b.url)
  );

  const slice = candidates.slice(offset, offset + limit);
  const items = await getPokemonSummaries(slice.map((pokemon) => pokemon.name));

  return {
    items,
    nextOffset: offset + limit < candidates.length ? offset + limit : null,
    total: candidates.length,
  };
}

export async function getTypes() {
  const response = await pokeFetch<ListResponse>("/type");
  return response.results
    .map((type) => type.name as PokemonTypeName)
    .filter((type) => TYPE_ORDER.includes(type))
    .sort((a, b) => TYPE_ORDER.indexOf(a) - TYPE_ORDER.indexOf(b));
}

export async function getType(type: PokemonTypeName | string) {
  return pokeFetch<TypeApi>(`/type/${type}`);
}

export async function getTypePokemonPage(type: string, offset = 0, limit = 24) {
  const resources = await getTypePokemonResources(type as PokemonTypeName);
  const sorted = resources.sort(
    (a, b) => getPokemonIdFromUrl(a.url) - getPokemonIdFromUrl(b.url)
  );
  const slice = sorted.slice(offset, offset + limit);
  const items = await getPokemonSummaries(slice.map((pokemon) => pokemon.name));

  return {
    items,
    nextOffset: offset + limit < sorted.length ? offset + limit : null,
    total: sorted.length,
  };
}

export async function getTypePokemonResources(type: PokemonTypeName) {
  const cached = typePokemonCache.get(type);

  if (cached) {
    return cached;
  }

  const detail = await getType(type);
  const resources = detail.pokemon.map((entry) => entry.pokemon);
  typePokemonCache.set(type, resources);
  return resources;
}

export async function getPokemonDetail(name: string): Promise<PokemonDetail> {
  const pokemon = await getPokemon(name);

  const [species, typeDetails] = await Promise.all([
    getPokemonSpecies(pokemon.species.name),
    Promise.all(pokemon.types.map((slot) => getType(slot.type.name))),
  ]);

  const evolution = species.evolution_chain
    ? await pokeFetch<EvolutionApi>(species.evolution_chain.url)
    : null;

  return {
    ...toPokemonSummary(pokemon, species),
    description: getEnglishFlavorText(species),
    genus: getEnglishGenus(species),
    habitat: species.habitat?.name,
    color: species.color?.name,
    evolution: evolution ? toEvolutionNode(evolution.chain) : null,
    weaknesses: calculateWeaknesses(typeDetails),
  };
}

export async function getRegions() {
  const response = await pokeFetch<ListResponse>("/region");
  return Promise.all(
    response.results.map((resource) => getRegionSummary(resource.name))
  );
}

export async function getRegionSummary(name: string): Promise<RegionSummary> {
  const detail = await getRegionApi(name);
  return {
    name: detail.name,
    displayName: formatName(detail.name),
    generation: formatName(detail.main_generation?.name ?? "unknown"),
    pokedexCount: detail.pokedexes.length,
    locationCount: detail.locations.length,
    accent: REGION_ACCENTS[detail.name] ?? "#2f80ed",
  };
}

export async function getRegionDetail(name: string): Promise<RegionDetail> {
  const detail = await getRegionApi(name);
  const summary = await getRegionSummary(name);
  const pokemonNames = await getRegionPokemonNames(name);
  const pokemon = await getPokemonSummaries(pokemonNames.slice(0, 36));

  return {
    ...summary,
    mainGeneration: formatName(detail.main_generation?.name ?? "unknown"),
    pokedexes: detail.pokedexes,
    versionGroups: detail.version_groups,
    pokemon,
  };
}

export async function getRegionPokemonNames(region: string) {
  const cached = regionPokemonCache.get(region);

  if (cached) {
    return cached;
  }

  const detail = await getRegionApi(region);
  const preferredPokedex =
    detail.pokedexes.find((pokedex) => pokedex.name === region) ??
    detail.pokedexes[0];

  if (!preferredPokedex) {
    regionPokemonCache.set(region, []);
    return [];
  }

  const pokedex = await pokeFetch<PokedexApi>(preferredPokedex.url);
  const names = Array.from(
    new Set(
      pokedex.pokemon_entries.map((entry) => entry.pokemon_species.name)
    )
  );
  regionPokemonCache.set(region, names);
  return names;
}

export function toPokemonSummary(
  pokemon: PokemonApi,
  species?: PokemonSpeciesApi
): PokemonSummary {
  return {
    id: pokemon.id,
    name: pokemon.name,
    speciesName: pokemon.species.name,
    image:
      pokemon.sprites.other?.["official-artwork"]?.front_default ??
      getPokemonImage(pokemon.id),
    sprite: pokemon.sprites.front_default ?? getPokemonSprite(pokemon.id),
    types: pokemon.types
      .sort((a, b) => a.slot - b.slot)
      .map((slot) => slot.type.name as PokemonTypeName),
    height: pokemon.height,
    weight: pokemon.weight,
    stats: pokemon.stats.map((stat) => ({
      name: stat.stat.name,
      value: stat.base_stat,
    })) as PokemonStat[],
    abilities: pokemon.abilities.map((entry) => entry.ability.name),
    isLegendary: species?.is_legendary ?? false,
    isMythical: species?.is_mythical ?? false,
  };
}

async function getSpecialPokemonResources(rarity: PokemonRarityFilter) {
  const cached = specialPokemonResourceCache.get(rarity);

  if (cached) {
    return cached;
  }

  const promise = getAllSpeciesResources().then(async (speciesResources) => {
    const speciesDetails = await mapLimit(speciesResources, 24, (resource) =>
      getPokemonSpecies(resource.name)
    );

    return speciesDetails
      .flatMap((species) => {
        const matches =
          rarity === "legendary" ? species.is_legendary : species.is_mythical;

        if (!matches) {
          return [];
        }

        const defaultVariety =
          species.varieties.find((variety) => variety.is_default) ??
          species.varieties[0];

        return defaultVariety ? [defaultVariety.pokemon] : [];
      })
      .sort((a, b) => getPokemonIdFromUrl(a.url) - getPokemonIdFromUrl(b.url));
  });

  specialPokemonResourceCache.set(rarity, promise);
  return promise;
}

async function mapLimit<T, R>(
  items: T[],
  limit: number,
  mapper: (item: T, index: number) => Promise<R>
) {
  const results = new Array<R>(items.length);
  let nextIndex = 0;
  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    async () => {
      while (nextIndex < items.length) {
        const currentIndex = nextIndex;
        nextIndex += 1;
        results[currentIndex] = await mapper(items[currentIndex], currentIndex);
      }
    }
  );

  await Promise.all(workers);
  return results;
}

function getEnglishFlavorText(species: PokemonSpeciesApi) {
  const entry = species.flavor_text_entries.find(
    (item) => item.language.name === "en"
  );

  return (
    entry?.flavor_text.replace(/[\n\f]/g, " ") ??
    "No field notes are available for this Pokémon yet."
  );
}

function getEnglishGenus(species: PokemonSpeciesApi) {
  return (
    species.genera.find((item) => item.language.name === "en")?.genus ??
    "Unknown Pokémon"
  );
}

function toEvolutionNode(chain: EvolutionChainLink): EvolutionNode {
  const id = getPokemonIdFromUrl(chain.species.url);
  const detail = chain.evolution_details[0];

  return {
    id,
    name: chain.species.name,
    image: getPokemonImage(id),
    trigger: detail?.trigger?.name,
    minLevel: detail?.min_level,
    evolvesTo: chain.evolves_to.map(toEvolutionNode),
  };
}

function calculateWeaknesses(types: TypeApi[]) {
  const multiplier = new Map<PokemonTypeName, number>(
    TYPE_ORDER.map((type) => [type, 1])
  );

  for (const type of types) {
    for (const relation of type.damage_relations.double_damage_from) {
      updateMultiplier(multiplier, relation.name as PokemonTypeName, 2);
    }
    for (const relation of type.damage_relations.half_damage_from) {
      updateMultiplier(multiplier, relation.name as PokemonTypeName, 0.5);
    }
    for (const relation of type.damage_relations.no_damage_from) {
      updateMultiplier(multiplier, relation.name as PokemonTypeName, 0);
    }
  }

  return Array.from(multiplier.entries())
    .filter(([, value]) => value > 1)
    .sort((a, b) => b[1] - a[1])
    .map(([type]) => type);
}

function updateMultiplier(
  map: Map<PokemonTypeName, number>,
  type: PokemonTypeName,
  factor: number
) {
  if (!TYPE_ORDER.includes(type)) {
    return;
  }

  map.set(type, (map.get(type) ?? 1) * factor);
}

async function getRegionApi(name: string) {
  return pokeFetch<RegionApi>(`/region/${name}`);
}
