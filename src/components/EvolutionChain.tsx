import { Link } from 'react-router-dom'
import type { ChainLink } from '../types/pokemon'
import { officialArtworkUrl } from '../api/pokeapi'

function idFromSpeciesUrl(url: string): number {
  const parts = url.split('/').filter(Boolean)
  return Number(parts[parts.length - 1])
}

function describeEvolution(link: ChainLink): string {
  const detail = link.evolution_details[0]
  if (!detail) return ''

  if (detail.min_level) return `Nível ${detail.min_level}`
  if (detail.item) return detail.item.name.replace(/-/g, ' ')
  if (detail.min_happiness) return 'Felicidade alta'
  if (detail.known_move) return `Move: ${detail.known_move.name.replace(/-/g, ' ')}`
  if (detail.time_of_day) return `Durante o ${detail.time_of_day === 'day' ? 'dia' : 'a noite'}`
  if (detail.trigger?.name === 'trade') return 'Troca'
  return 'Evolução especial'
}

function EvolutionNode({
  link,
  currentId,
}: {
  link: ChainLink
  currentId: number
}) {
  const id = idFromSpeciesUrl(link.species.url)
  const isCurrent = id === currentId
  const hasChildren = link.evolves_to.length > 0

  return (
    <div className="flex items-center gap-3">
      <Link
        to={`/pokemon/${id}`}
        className={`flex flex-col items-center rounded-xl px-3 py-3 transition hover:bg-white/10 ${
          isCurrent ? 'bg-white/10 ring-2 ring-yellow-300' : ''
        }`}
      >
        <img
          src={officialArtworkUrl(id)}
          alt={link.species.name}
          className="h-20 w-20 object-contain sm:h-24 sm:w-24"
        />
        <span className="mt-1 text-center text-sm font-semibold capitalize">
          {link.species.name.replace(/-/g, ' ')}
        </span>
      </Link>

      {hasChildren && (
        <div className="flex flex-col gap-4">
          {link.evolves_to.map((child) => (
            <div key={child.species.name} className="flex items-center gap-2">
              <div className="flex flex-col items-center text-white/40">
                <span className="text-xl">&rarr;</span>
                <span className="max-w-[90px] text-center text-[10px] capitalize leading-tight">
                  {describeEvolution(child)}
                </span>
              </div>
              <EvolutionNode link={child} currentId={currentId} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function EvolutionChain({
  chain,
  currentId,
}: {
  chain: ChainLink
  currentId: number
}) {
  return (
    <div className="overflow-x-auto">
      <div className="flex min-w-max items-center px-2 py-4">
        <EvolutionNode link={chain} currentId={currentId} />
      </div>
    </div>
  )
}
