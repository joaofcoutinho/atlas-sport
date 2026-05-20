import { FEATURED_PHOTOS } from '@/data/featured-photos'
import type { CategoryId } from '@/types'

export interface ShowcaseCategory {
  id: CategoryId
  label: string
  sub: string
  photo: string
}

/**
 * Categorias em destaque na seção "Sobre a marca".
 * As fotos são servidas localmente de /public/jerseys.
 */
export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  {
    id: 'selecoes',
    label: 'Seleções',
    sub: '42 times',
    photo: FEATURED_PHOTOS['Brasil'][0],
  },
  {
    id: 'times-br',
    label: 'Times Brasileiros',
    sub: '28 clubes',
    photo: FEATURED_PHOTOS['Flamengo'][0],
  },
  {
    id: 'retro',
    label: 'Camisas Retrô',
    sub: '20 clássicos',
    photo: '/jerseys/showcase-retro.jpg',
  },
  {
    id: 'nba',
    label: 'NBA',
    sub: '30 franquias',
    photo: FEATURED_PHOTOS['Lakers'][0],
  },
]
