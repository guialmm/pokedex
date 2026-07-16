import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  bestPortugueseOrEnglishFlavorText,
  bestPortugueseOrEnglishGenus,
  fetchEvolutionChain,
  fetchPokemon,
  fetchSpecies,
  officialArtworkUrl,
} from '../api/pokeapi'
import type { EvolutionChain as EvolutionChainType, Pokemon, PokemonSpecies } from '../types/pokemon'
import { typeTheme } from '../typeColors'
import TypeBadge from '../components/TypeBadge'
import StatBar from '../components/StatBar'
import EvolutionChainView from '../components/EvolutionChain'
import Loader from '../components/Loader'

export default function PokemonDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [species, setSpecies] = useState<PokemonSpecies | null>(null)
  const [evolution, setEvolution] = useState<EvolutionChainType | null>(null)
  const [shiny, setShiny] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    setLoading(true)
    setShiny(false)
    setPokemon(null)
    setSpecies(null)
    setEvolution(null)

    fetchPokemon(id)
      .then((p) => {
        if (cancelled) return
        setPokemon(p)
        return fetchSpecies(p.species.name)
      })
      .then((s) => {
        if (cancelled || !s) return
        setSpecies(s)
        return fetchEvolutionChain(s.evolution_chain.url)
      })
      .then((e) => {
        if (cancelled || !e) return
        setEvolution(e)
      })
      .catch(console.error)
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [id])

  if (loading || !pokemon) {
    return <Loader label="Carregando Pokémon..." />
  }

  const mainType = pokemon.types[0]?.type.name ?? 'normal'
  const theme = typeTheme(mainType)
  const artwork = shiny
    ? (pokemon.sprites.other['official-artwork'].front_shiny ?? officialArtworkUrl(pokemon.id, true))
    : (pokemon.sprites.other['official-artwork'].front_default ?? officialArtworkUrl(pokemon.id))

  const heightM = (pokemon.height / 10).toFixed(1)
  const weightKg = (pokemon.weight / 10).toFixed(1)

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/20"
        >
          &larr; Voltar
        </Link>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate(`/pokemon/${pokemon.id - 1}`)}
            disabled={pokemon.id <= 1}
            className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/20 disabled:opacity-30"
          >
            &larr; Anterior
          </button>
          <button
            type="button"
            onClick={() => navigate(`/pokemon/${pokemon.id + 1}`)}
            className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/20"
          >
            Próximo &rarr;
          </button>
        </div>
      </div>

      <motion.div
        key={pokemon.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={`rounded-3xl bg-gradient-to-br ${theme.gradient} p-6 text-black shadow-2xl sm:p-10`}
      >
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-10">
          <div className="flex flex-col items-center">
            <img
              src={artwork}
              alt={pokemon.name}
              className="h-48 w-48 object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.35)] sm:h-56 sm:w-56"
            />
            <button
              type="button"
              onClick={() => setShiny((s) => !s)}
              className="mt-2 flex items-center gap-1 rounded-full bg-black/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide hover:bg-black/25"
            >
              ✨ {shiny ? 'Ver normal' : 'Ver shiny'}
            </button>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <p className="font-mono text-lg font-bold opacity-60">
              #{String(pokemon.id).padStart(3, '0')}
            </p>
            <h1 className="text-4xl font-extrabold capitalize">
              {pokemon.name.replace(/-/g, ' ')}
            </h1>
            {species && (
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide opacity-70">
                {bestPortugueseOrEnglishGenus(species)}
              </p>
            )}
            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              {pokemon.types.map((t) => (
                <TypeBadge key={t.type.name} type={t.type.name} />
              ))}
            </div>

            {species && (
              <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-80">
                {bestPortugueseOrEnglishFlavorText(species)}
              </p>
            )}

            <div className="mt-5 flex justify-center gap-6 sm:justify-start">
              <div>
                <p className="text-xs uppercase opacity-60">Altura</p>
                <p className="text-lg font-bold">{heightM} m</p>
              </div>
              <div>
                <p className="text-xs uppercase opacity-60">Peso</p>
                <p className="text-lg font-bold">{weightKg} kg</p>
              </div>
              <div>
                <p className="text-xs uppercase opacity-60">Exp. Base</p>
                <p className="text-lg font-bold">{pokemon.base_experience ?? '-'}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-1 text-xs uppercase tracking-wide opacity-60">Habilidades</p>
              <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                {pokemon.abilities.map((a) => (
                  <span
                    key={a.ability.name}
                    className="rounded-full bg-black/15 px-3 py-1 text-xs font-semibold capitalize"
                  >
                    {a.ability.name.replace(/-/g, ' ')}
                    {a.is_hidden && ' (oculta)'}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-8 rounded-3xl bg-white/5 p-6 backdrop-blur sm:p-8">
        <h2 className="mb-4 text-xl font-bold">Estatísticas Base</h2>
        <div className="flex flex-col gap-3">
          {pokemon.stats.map((s) => (
            <StatBar
              key={s.stat.name}
              name={s.stat.name}
              value={s.base_stat}
              color={theme.ring}
            />
          ))}
        </div>
      </div>

      {evolution && (
        <div className="mt-8 rounded-3xl bg-white/5 p-6 backdrop-blur sm:p-8">
          <h2 className="mb-2 text-xl font-bold">Cadeia de Evolução</h2>
          <EvolutionChainView chain={evolution.chain} currentId={pokemon.id} />
        </div>
      )}
    </div>
  )
}
