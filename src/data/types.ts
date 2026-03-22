export interface UltimateFormData {
  description: string
  powers: string[]
  weakness: string
  dialogue: string
  attackPower: number
  strength: number
  speed: number
  intelligence: number
  cinematicDesc: string
}

export interface AlienData {
  name: string
  image: string
  season: 'classic' | 'alien-force' | 'ultimate-alien' | 'omniverse'
  hasUltimate?: boolean
  ultimateImage?: string
  ultimateForm?: UltimateFormData
  species: string
  homePlanet: string
  description: string
  powers: string[]
  weakness: string
  firstAppearance: string
  dialogue: string
  attackPower: number
  strength: number
  speed: number
  intelligence: number
  cinematicDesc: string
}

export interface SeasonConfig {
  id: string
  label: string
  years: string
  folder: string
  benImage: string
  watchImage: string
  posterImage: string
  videoSrc: string
  heroTitle: string
  heroSubtitle: string
  watchName: string
  alienCount: number
  benTitle: string
  benOrigin: string
  benEvolution: string
  benPersonality: string
  benVillains: string
}
