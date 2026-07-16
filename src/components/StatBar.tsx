import { motion } from 'framer-motion'

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Atq. Especial',
  'special-defense': 'Def. Especial',
  speed: 'Velocidade',
}

const MAX_STAT = 255

export default function StatBar({
  name,
  value,
  color,
}: {
  name: string
  value: number
  color: string
}) {
  const pct = Math.min(100, (value / MAX_STAT) * 100)

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-28 shrink-0 text-white/70">
        {STAT_LABELS[name] ?? name}
      </span>
      <span className="w-10 shrink-0 text-right font-mono font-semibold">
        {value}
      </span>
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
