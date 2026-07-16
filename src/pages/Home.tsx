import { useEffect, useMemo, useRef, useState } from 'react'
import {
  fetchAllPokemonEntries,
  fetchAllTypes,
  fetchPokemon,
  fetchPokemonByType,
} from '../api/pokeapi'
import type { Pokemon, PokemonListEntry } from '../types/pokemon'
import SearchBar from '../components/SearchBar'
import TypeFilter from '../components/TypeFilter'
import PokemonCard from '../components/PokemonCard'
import CardSkeleton from '../components/CardSkeleton'
import Loader from '../components/Loader'
import { useDebouncedValue } from '../hooks/useDebouncedValue'

const PAGE_SIZE = 30

export default function Home() {
  const [allEntries, setAllEntries] = useState<PokemonListEntry[] | null>(null)
  const [allTypes, setAllTypes] = useState<string[]>([])
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebouncedValue(search, 250)
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [typeMembers, setTypeMembers] = useState<Record<string, Set<string>>>({})
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [details, setDetails] = useState<Record<number, Pokemon>>({})
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    fetchAllPokemonEntries().then(setAllEntries).catch(console.error)
    fetchAllTypes().then(setAllTypes).catch(console.error)
  }, [])

  useEffect(() => {
    if (!selectedType || typeMembers[selectedType]) return
    fetchPokemonByType(selectedType).then((set) =>
      setTypeMembers((prev) => ({ ...prev, [selectedType]: set })),
    )
  }, [selectedType, typeMembers])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [debouncedSearch, selectedType])

  const filteredEntries = useMemo(() => {
    if (!allEntries) return []
    const query = debouncedSearch.trim().toLowerCase()
    const members = selectedType ? typeMembers[selectedType] : null

    return allEntries.filter((entry) => {
      if (members && !members.has(entry.name)) return false
      if (!query) return true
      return (
        entry.name.toLowerCase().includes(query) ||
        String(entry.id) === query
      )
    })
  }, [allEntries, debouncedSearch, selectedType, typeMembers])

  const visibleEntries = filteredEntries.slice(0, visibleCount)

  useEffect(() => {
    const missing = visibleEntries.filter((e) => !details[e.id])
    if (missing.length === 0) return
    let cancelled = false

    Promise.all(missing.map((e) => fetchPokemon(e.id))).then((results) => {
      if (cancelled) return
      setDetails((prev) => {
        const next = { ...prev }
        for (const p of results) next[p.id] = p
        return next
      })
    })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleEntries.map((e) => e.id).join(',')])

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((c) => Math.min(c + PAGE_SIZE, filteredEntries.length))
        }
      },
      { rootMargin: '400px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [filteredEntries.length])

  if (!allEntries) {
    return <Loader label="Carregando Pokédex..." />
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-3">
          <span className="pokeball-spinner !h-10 !w-10 [animation-duration:3s]" />
          <h1 className="bg-gradient-to-r from-red-400 via-yellow-300 to-red-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            Pokédex
          </h1>
        </div>
        <p className="max-w-xl text-white/50">
          Explore todos os Pokémon, seus atributos, habilidades e cadeias de
          evolução — dados em tempo real via PokéAPI.
        </p>
        <SearchBar value={search} onChange={setSearch} />
        <TypeFilter
          types={allTypes}
          selected={selectedType}
          onToggle={setSelectedType}
        />
        <p className="text-sm text-white/40">
          {filteredEntries.length} Pokémon encontrados
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {visibleEntries.map((entry) =>
          details[entry.id] ? (
            <PokemonCard key={entry.id} pokemon={details[entry.id]} />
          ) : (
            <CardSkeleton key={entry.id} />
          ),
        )}
      </div>

      {visibleCount < filteredEntries.length && (
        <div ref={sentinelRef} className="mt-10 flex justify-center">
          <div className="pokeball-spinner" />
        </div>
      )}

      {filteredEntries.length === 0 && (
        <p className="mt-16 text-center text-white/40">
          Nenhum Pokémon encontrado para essa busca.
        </p>
      )}
    </div>
  )
}
