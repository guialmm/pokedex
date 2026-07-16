export interface NamedAPIResource {
  name: string
  url: string
}

export interface PokemonListEntry {
  id: number
  name: string
  url: string
}

export interface PokemonSprites {
  front_default: string | null
  front_shiny: string | null
  other: {
    'official-artwork': {
      front_default: string | null
      front_shiny: string | null
    }
    home: {
      front_default: string | null
      front_shiny: string | null
    }
  }
}

export interface PokemonStat {
  base_stat: number
  effort: number
  stat: NamedAPIResource
}

export interface PokemonType {
  slot: number
  type: NamedAPIResource
}

export interface PokemonAbility {
  ability: NamedAPIResource
  is_hidden: boolean
  slot: number
}

export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number
  order: number
  sprites: PokemonSprites
  stats: PokemonStat[]
  types: PokemonType[]
  abilities: PokemonAbility[]
  species: NamedAPIResource
  cries?: { latest: string; legacy: string }
}

export interface FlavorTextEntry {
  flavor_text: string
  language: NamedAPIResource
  version: NamedAPIResource
}

export interface Genus {
  genus: string
  language: NamedAPIResource
}

export interface PokemonSpecies {
  id: number
  name: string
  flavor_text_entries: FlavorTextEntry[]
  genera: Genus[]
  evolution_chain: { url: string }
  color: NamedAPIResource
  habitat: NamedAPIResource | null
  egg_groups: NamedAPIResource[]
  is_legendary: boolean
  is_mythical: boolean
  is_baby: boolean
}

export interface ChainLink {
  species: NamedAPIResource
  evolves_to: ChainLink[]
  evolution_details: {
    min_level: number | null
    item: NamedAPIResource | null
    trigger: NamedAPIResource | null
    min_happiness: number | null
    known_move: NamedAPIResource | null
    time_of_day: string | null
  }[]
}

export interface EvolutionChain {
  id: number
  chain: ChainLink
}
