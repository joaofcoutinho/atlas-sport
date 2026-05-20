export type CategoryId =
  | 'selecoes'
  | 'times-br'
  | 'inglaterra'
  | 'espanha'
  | 'italia'
  | 'alemanha'
  | 'franca'
  | 'mls'
  | 'especiais'
  | 'retro'
  | 'nba'

export interface Team {
  name: string
  /** logo slug, ex: 'brasil' or 'ligue-1/psg' */
  logo: string
  /** Google Photos catalog link */
  catalogUrl: string
  category: CategoryId
}

export interface Category {
  id: CategoryId
  label: string
  badge: string
  count: number
}

export interface ShirtType {
  name: string
  price: number
  description: string
}

export interface Seller {
  name: string
  /** ex: '552799994338' */
  phone: string
}

export interface ModalState {
  isOpen: boolean
  team: Team | null
  selectedType: ShirtType | null
  selectedSize: string | null
}

export type SellerId = 'arthur' | 'abner'

export interface SizeRow {
  [column: string]: string
}

export interface SizeTable {
  id: string
  label: string
  columns: string[]
  rows: SizeRow[]
}
