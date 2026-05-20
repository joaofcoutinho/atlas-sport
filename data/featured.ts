import { TEAMS } from '@/data/teams'
import { FEATURED_PHOTOS } from '@/data/featured-photos'
import type { Team } from '@/types'

/**
 * 12 seleções/clubes em destaque na home — os mais pedidos.
 * Referenciados por `name` dos objetos em TEAMS.
 */
const FEATURED_NAMES = [
  'Brasil',
  'Argentina',
  'Flamengo',
  'Corinthians',
  'Palmeiras',
  'Real Madrid',
  'Barcelona',
  'Inter Miami CF',
  'Paris Saint-Germain',
  'Liverpool',
  'Manchester City',
  'Lakers',
] as const

/** Nome amigável da liga exibido no badge de cada card em destaque. */
export const FEATURED_BADGES: Record<string, string> = {
  Brasil: 'Seleção',
  Argentina: 'Seleção',
  Flamengo: 'Brasileirão',
  Corinthians: 'Brasileirão',
  Palmeiras: 'Brasileirão',
  'Real Madrid': 'La Liga',
  Barcelona: 'La Liga',
  'Inter Miami CF': 'MLS',
  'Paris Saint-Germain': 'Ligue 1',
  Liverpool: 'Premier League',
  'Manchester City': 'Premier League',
  Lakers: 'NBA',
}

/** Descrição estilo e-commerce exibida em cada card. */
const FEATURED_DESCRIPTIONS: Record<string, string> = {
  Brasil:
    'Manto da Seleção Brasileira com escudo da CBF. Modelos Fã e Player em tecido premium.',
  Argentina:
    'Camisa da Argentina campeã, com as três estrelas. Modelos Fã e Player profissionais.',
  Flamengo:
    'Manto rubro-negro do Flamengo. Edições atuais e clássicas, nome e número personalizados.',
  Corinthians:
    'Camisa do Timão com escudo bordado. Modelos Fã e Player, qualidade de jogo.',
  Palmeiras:
    'Manto alviverde do Palmeiras. Tecido premium, modelos Fã e Player.',
  'Real Madrid':
    'Camisa dos Galácticos do Real Madrid. Modelos Fã e Player, acabamento profissional.',
  Barcelona:
    'Manto blaugrana do Barcelona. Edições atuais e retrô em tecido premium.',
  'Inter Miami CF':
    'Camisa rosa do Inter Miami CF — o manto da MLS mais pedido. Modelos Fã e Player.',
  'Paris Saint-Germain':
    'Manto do PSG, edições da Ligue 1. Tecido profissional e customização grátis.',
  Liverpool:
    'Camisa vermelha do Liverpool com o escudo dos Reds. Modelos Fã e Player.',
  'Manchester City':
    'Manto celeste do Manchester City. Modelos Fã e Player, qualidade premium.',
  Lakers:
    'Regata oficial dos Los Angeles Lakers. Modelo NBA silkado e Player Version.',
}

export interface FeaturedProduct {
  team: Team
  badge: string
  description: string
  /** Menor preço disponível para a categoria do time. */
  priceFrom: number
  /** Fotos reais do produto (carrossel). */
  photos: string[]
}

function resolveTeam(name: string): Team {
  const exact = TEAMS.find((t) => t.name === name)
  if (exact) return exact
  const partial = TEAMS.find((t) =>
    t.name.toLowerCase().includes(name.toLowerCase()),
  )
  if (partial) return partial
  throw new Error(`Time em destaque não encontrado em TEAMS: ${name}`)
}

export const FEATURED_PRODUCTS: FeaturedProduct[] = FEATURED_NAMES.map(
  (name) => {
    const team = resolveTeam(name)
    return {
      team,
      badge: FEATURED_BADGES[name] ?? 'Premium',
      description: FEATURED_DESCRIPTIONS[name] ?? '',
      priceFrom: team.category === 'nba' ? 170 : 150,
      photos: FEATURED_PHOTOS[name] ?? [],
    }
  },
)

/** Lista simples de times em destaque (usada no grid de logos do Hero). */
export const FEATURED_TEAMS: Team[] = FEATURED_PRODUCTS.map((p) => p.team)
