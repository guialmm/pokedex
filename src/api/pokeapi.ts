import type {
  EvolutionChain,
  Pokemon,
  PokemonListEntry,
  PokemonSpecies,
} from '../types/pokemon'

const BASE_URL = 'https://pokeapi.co/api/v2'

const cache = new Map<string, unknown>()

async function getJSON<T>(url: string): Promise<T> {
  if (cache.has(url)) return cache.get(url) as T
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Falha ao buscar ${url}: ${res.status}`)
  const data = (await res.json()) as T
  cache.set(url, data)
  return data
}

function idFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean)
  return Number(parts[parts.length - 1])
}

export function officialArtworkUrl(id: number, shiny = false): string {
  const path = shiny ? 'official-artwork/shiny' : 'official-artwork'
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/${path}/${id}.png`
}

export function spriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
}

// Total known species count (kept generous; PokeAPI returns actual count too)
export async function fetchAllPokemonEntries(): Promise<PokemonListEntry[]> {
  const data = await getJSON<{
    results: { name: string; url: string }[]
  }>(`${BASE_URL}/pokemon?limit=100000&offset=0`)

  return data.results.map((r) => ({
    id: idFromUrl(r.url),
    name: r.name,
    url: r.url,
  }))
}

export async function fetchPokemonByType(typeName: string): Promise<Set<string>> {
  const data = await getJSON<{
    pokemon: { pokemon: { name: string; url: string } }[]
  }>(`${BASE_URL}/type/${typeName}`)
  return new Set(data.pokemon.map((p) => p.pokemon.name))
}

export async function fetchAllTypes(): Promise<string[]> {
  const data = await getJSON<{ results: { name: string }[] }>(
    `${BASE_URL}/type`,
  )
  return data.results
    .map((t) => t.name)
    .filter((t) => t !== 'unknown' && t !== 'shadow')
}

export async function fetchPokemon(idOrName: string | number): Promise<Pokemon> {
  return getJSON<Pokemon>(`${BASE_URL}/pokemon/${idOrName}`)
}

export async function fetchSpecies(idOrName: string | number): Promise<PokemonSpecies> {
  return getJSON<PokemonSpecies>(`${BASE_URL}/pokemon-species/${idOrName}`)
}

export async function fetchEvolutionChain(url: string): Promise<EvolutionChain> {
  return getJSON<EvolutionChain>(url)
}

export function bestPortugueseOrEnglishFlavorText(
  species: PokemonSpecies,
): string {
  const pt = species.flavor_text_entries.find(
    (e) => e.language.name === 'pt' || e.language.name === 'pt-BR',
  )
  const en = species.flavor_text_entries.find((e) => e.language.name === 'en')
  const entry = pt ?? en ?? species.flavor_text_entries[0]
  return entry ? entry.flavor_text.replace(/[\n\f\r]/g, ' ') : ''
}

export function bestPortugueseOrEnglishGenus(species: PokemonSpecies): string {
  const pt = species.genera.find(
    (g) => g.language.name === 'pt' || g.language.name === 'pt-BR',
  )
  const en = species.genera.find((g) => g.language.name === 'en')
  return (pt ?? en)?.genus ?? ''
}
