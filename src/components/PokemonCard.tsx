import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Pokemon } from '../types/pokemon'
import { officialArtworkUrl } from '../api/pokeapi'
import { typeTheme } from '../typeColors'
import TypeBadge from './TypeBadge'

export default function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
  const mainType = pokemon.types[0]?.type.name ?? 'normal'
  const theme = typeTheme(mainType)
  const artwork =
    pokemon.sprites.other['official-artwork'].front_default ??
    officialArtworkUrl(pokemon.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <Link
        to={`/pokemon/${pokemon.id}`}
        className={`card-shine group relative flex flex-col items-center rounded-2xl bg-gradient-to-br ${theme.gradient} p-4 pt-10 shadow-lg transition-transform duration-200 hover:-translate-y-1 hover:shadow-2xl`}
      >
        <span className="absolute left-3 top-3 font-mono text-sm font-bold text-black/30">
          #{String(pokemon.id).padStart(3, '0')}
        </span>
        <img
          src={artwork}
          alt={pokemon.name}
          loading="lazy"
          className="h-28 w-28 object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110"
        />
        <h3 className="mt-3 text-center text-base font-bold capitalize text-black/80">
          {pokemon.name.replace(/-/g, ' ')}
        </h3>
        <div className="mt-2 flex flex-wrap justify-center gap-1.5">
          {pokemon.types.map((t) => (
            <TypeBadge key={t.type.name} type={t.type.name} size="sm" />
          ))}
        </div>
      </Link>
    </motion.div>
  )
}
