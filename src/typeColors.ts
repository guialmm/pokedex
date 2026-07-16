export interface TypeTheme {
  bg: string
  text: string
  gradient: string
  ring: string
}

export const TYPE_COLORS: Record<string, TypeTheme> = {
  normal: { bg: '#A8A77A', text: '#fff', gradient: 'from-[#c6c6a7] to-[#A8A77A]', ring: '#A8A77A' },
  fire: { bg: '#EE8130', text: '#fff', gradient: 'from-[#f5a25c] to-[#EE8130]', ring: '#EE8130' },
  water: { bg: '#6390F0', text: '#fff', gradient: 'from-[#8fb1f7] to-[#6390F0]', ring: '#6390F0' },
  electric: { bg: '#F7D02C', text: '#3a3a1a', gradient: 'from-[#fbe36b] to-[#F7D02C]', ring: '#F7D02C' },
  grass: { bg: '#7AC74C', text: '#fff', gradient: 'from-[#a3e079] to-[#7AC74C]', ring: '#7AC74C' },
  ice: { bg: '#96D9D6', text: '#274a48', gradient: 'from-[#c2ecea] to-[#96D9D6]', ring: '#96D9D6' },
  fighting: { bg: '#C22E28', text: '#fff', gradient: 'from-[#e2645f] to-[#C22E28]', ring: '#C22E28' },
  poison: { bg: '#A33EA1', text: '#fff', gradient: 'from-[#cb70c9] to-[#A33EA1]', ring: '#A33EA1' },
  ground: { bg: '#E2BF65', text: '#463619', gradient: 'from-[#f0da9c] to-[#E2BF65]', ring: '#E2BF65' },
  flying: { bg: '#A98FF3', text: '#fff', gradient: 'from-[#cdbdfa] to-[#A98FF3]', ring: '#A98FF3' },
  psychic: { bg: '#F95587', text: '#fff', gradient: 'from-[#fc93af] to-[#F95587]', ring: '#F95587' },
  bug: { bg: '#A6B91A', text: '#fff', gradient: 'from-[#c9d861] to-[#A6B91A]', ring: '#A6B91A' },
  rock: { bg: '#B6A136', text: '#fff', gradient: 'from-[#d6c46f] to-[#B6A136]', ring: '#B6A136' },
  ghost: { bg: '#735797', text: '#fff', gradient: 'from-[#9d84bb] to-[#735797]', ring: '#735797' },
  dragon: { bg: '#6F35FC', text: '#fff', gradient: 'from-[#9c73fd] to-[#6F35FC]', ring: '#6F35FC' },
  dark: { bg: '#705746', text: '#fff', gradient: 'from-[#9b8375] to-[#705746]', ring: '#705746' },
  steel: { bg: '#B7B7CE', text: '#33333d', gradient: 'from-[#dadae7] to-[#B7B7CE]', ring: '#B7B7CE' },
  fairy: { bg: '#D685AD', text: '#fff', gradient: 'from-[#e9b6cf] to-[#D685AD]', ring: '#D685AD' },
  stellar: { bg: '#5DA6C7', text: '#fff', gradient: 'from-[#9ecde3] to-[#5DA6C7]', ring: '#5DA6C7' },
  unknown: { bg: '#68A090', text: '#fff', gradient: 'from-[#9ecabf] to-[#68A090]', ring: '#68A090' },
}

export function typeTheme(type: string): TypeTheme {
  return TYPE_COLORS[type] ?? TYPE_COLORS.normal
}
