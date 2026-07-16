import { typeTheme } from '../typeColors'

const TYPE_LABELS_PT: Record<string, string> = {
  normal: 'Normal',
  fire: 'Fogo',
  water: 'Água',
  electric: 'Elétrico',
  grass: 'Planta',
  ice: 'Gelo',
  fighting: 'Lutador',
  poison: 'Veneno',
  ground: 'Terra',
  flying: 'Voador',
  psychic: 'Psíquico',
  bug: 'Inseto',
  rock: 'Pedra',
  ghost: 'Fantasma',
  dragon: 'Dragão',
  dark: 'Sombrio',
  steel: 'Aço',
  fairy: 'Fada',
  stellar: 'Estelar',
  unknown: '???',
}

export function typeLabel(type: string): string {
  return TYPE_LABELS_PT[type] ?? type
}

export default function TypeBadge({
  type,
  size = 'md',
}: {
  type: string
  size?: 'sm' | 'md'
}) {
  const theme = typeTheme(type)
  const sizeClasses =
    size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-3 py-1'

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold uppercase tracking-wide shadow-sm ${sizeClasses}`}
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {typeLabel(type)}
    </span>
  )
}
