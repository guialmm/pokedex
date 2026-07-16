import { typeTheme } from '../typeColors'
import { typeLabel } from './TypeBadge'

export default function TypeFilter({
  types,
  selected,
  onToggle,
}: {
  types: string[]
  selected: string | null
  onToggle: (type: string | null) => void
}) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <button
        type="button"
        onClick={() => onToggle(null)}
        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide transition ${
          selected === null
            ? 'bg-white text-black shadow'
            : 'bg-white/10 text-white/70 hover:bg-white/20'
        }`}
      >
        Todos
      </button>
      {types.map((type) => {
        const theme = typeTheme(type)
        const isActive = selected === type
        return (
          <button
            key={type}
            type="button"
            onClick={() => onToggle(isActive ? null : type)}
            className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide shadow transition"
            style={{
              backgroundColor: isActive ? theme.bg : 'rgba(255,255,255,0.08)',
              color: isActive ? theme.text : 'rgba(255,255,255,0.7)',
              outline: isActive ? `2px solid ${theme.bg}` : 'none',
              outlineOffset: '2px',
            }}
          >
            {typeLabel(type)}
          </button>
        )
      })}
    </div>
  )
}
