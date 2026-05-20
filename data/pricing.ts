import type { ShirtType, SizeTable } from '@/types'

export const SHIRT_TYPES: Record<'default' | 'nba' | 'infantil', ShirtType[]> =
  {
    default: [
      {
        name: 'Camisa Fã',
        price: 150,
        description: 'Modelo torcedor, acabamento premium',
      },
      {
        name: 'Player Version',
        price: 170,
        description: 'Modelo jogador, tecido profissional',
      },
      {
        name: 'Camisa Retrô',
        price: 180,
        description: 'Edições históricas e inesquecíveis',
      },
      {
        name: 'Manga Longa',
        price: 180,
        description: 'Todos os times, modelo manga longa',
      },
    ],
    nba: [
      {
        name: 'Regata NBA',
        price: 210,
        description: 'Regata silkada oficial',
      },
      {
        name: 'Player Version',
        price: 170,
        description: 'Modelo jogador, tecido profissional',
      },
    ],
    infantil: [
      {
        name: 'Kit Infantil',
        price: 130,
        description: 'Camisa + shorts, tamanhos 16–28',
      },
    ],
  }

/**
 * Modelos exibidos na grade da seção de Preços.
 * `action: 'modal'` abre o OrderModal pré-selecionando o modelo;
 * `action: 'catalog'` leva direto ao catálogo Google Photos do produto.
 */
export interface PriceModel {
  name: string
  price: number
  description: string
  icon: string
  bestSeller?: boolean
  action: 'modal' | 'catalog'
  /** Nome do tipo correspondente em SHIRT_TYPES (para action 'modal'). */
  presetType?: string
  /** Categoria de time sugerida ao abrir o modal. */
  presetCategory?: 'default' | 'nba'
  /** URL do catálogo (para action 'catalog'). */
  catalogUrl?: string
}

export const PRICE_MODELS: PriceModel[] = [
  {
    name: 'Camisa Fã',
    price: 150,
    description: 'Modelo torcedor, acabamento premium',
    icon: 'shirt',
    action: 'modal',
    presetType: 'Camisa Fã',
    presetCategory: 'default',
  },
  {
    name: 'Player Version',
    price: 170,
    description: 'Modelo jogador, tecido profissional',
    icon: 'shirt',
    bestSeller: true,
    action: 'modal',
    presetType: 'Player Version',
    presetCategory: 'default',
  },
  {
    name: 'Camisa Retrô',
    price: 180,
    description: 'Edições históricas e inesquecíveis',
    icon: 'shirt',
    action: 'modal',
    presetType: 'Camisa Retrô',
    presetCategory: 'default',
  },
  {
    name: 'Manga Longa',
    price: 180,
    description: 'Modelo manga longa, todos os times',
    icon: 'shirt',
    action: 'modal',
    presetType: 'Manga Longa',
    presetCategory: 'default',
  },
  {
    name: 'Regata NBA',
    price: 210,
    description: 'Regatas oficiais das franquias NBA',
    icon: 'basketball',
    action: 'modal',
    presetType: 'Regata NBA',
    presetCategory: 'nba',
  },
  {
    name: 'Kit Infantil',
    price: 130,
    description: 'Tamanhos 16 ao 28 · Preço fixo',
    icon: 'shirt',
    action: 'catalog',
    catalogUrl:
      'https://photos.google.com/share/AF1QipNzO9O14qDltaCwg-UrQmxIq_u9erocoR2-_93SdGTwGUZes9-KnHLEDRkoTE3vmw?key=YnItTlYydGhJVi0yVmswZVFCWDJkdm5RMHRVRnl3',
  },
  {
    name: 'Corta Vento',
    price: 300,
    description: 'Windbreaker premium · Preço fixo',
    icon: 'jacket',
    action: 'catalog',
    catalogUrl:
      'https://photos.google.com/share/AF1QipMdBWMkXWe9hPIUG9PdKiLiooARy3LtXSFEz4eIGRs-QrH4yCrZHLuTFU79_klNvQ?key=NlY4UElsR2VnX2Y0NjlXeDhwcWUwdFJ1S3IyVzdB',
  },
]

export const SIZES: Record<'default' | 'nba' | 'infantil', string[]> = {
  default: ['P', 'M', 'G', 'GG', '2XL', '3XL'],
  nba: ['P', 'M', 'G', 'GG', '2XL'],
  infantil: ['16', '18', '20', '22', '24', '25', '28'],
}

export interface Discount {
  qty: string
  discount: string | null
  example: string
}

export const DISCOUNTS: Discount[] = [
  { qty: '1 camisa', discount: null, example: 'R$150/un' },
  { qty: '3–5 camisas', discount: '5% OFF', example: '≈ R$142/un' },
  { qty: '6–9 camisas', discount: '10% OFF', example: '≈ R$135/un' },
  { qty: '10+ camisas', discount: '15% OFF', example: '≈ R$127/un' },
]

export const SIZE_TABLES: SizeTable[] = [
  {
    id: 'fan',
    label: 'Camisa Fã',
    columns: ['TAM', 'COMPR.', 'LARG.', 'ALTURA', 'PESO kg'],
    rows: [
      {
        TAM: 'P',
        'COMPR.': '69–71',
        'LARG.': '53–55',
        ALTURA: '162–170',
        'PESO kg': '50–52',
      },
      {
        TAM: 'M',
        'COMPR.': '71–73',
        'LARG.': '55–57',
        ALTURA: '170–176',
        'PESO kg': '62–78',
      },
      {
        TAM: 'G',
        'COMPR.': '73–75',
        'LARG.': '57–58',
        ALTURA: '176–182',
        'PESO kg': '78–83',
      },
      {
        TAM: 'GG',
        'COMPR.': '75–78',
        'LARG.': '58–60',
        ALTURA: '182–190',
        'PESO kg': '83–90',
      },
      {
        TAM: '2XL',
        'COMPR.': '78–81',
        'LARG.': '60–62',
        ALTURA: '190–195',
        'PESO kg': '90–97',
      },
      {
        TAM: '3XL',
        'COMPR.': '81–83',
        'LARG.': '62–64',
        ALTURA: '192–197',
        'PESO kg': '97–104',
      },
    ],
  },
  {
    id: 'player',
    label: 'Player',
    columns: ['TAM', 'COMPR.', 'LARG.', 'ALTURA', 'PESO kg'],
    rows: [
      {
        TAM: 'P',
        'COMPR.': '69–71',
        'LARG.': '50–52',
        ALTURA: '162–170',
        'PESO kg': '50–52',
      },
      {
        TAM: 'M',
        'COMPR.': '71–73',
        'LARG.': '52–54',
        ALTURA: '170–176',
        'PESO kg': '62–78',
      },
      {
        TAM: 'G',
        'COMPR.': '73–75',
        'LARG.': '54–55',
        ALTURA: '176–182',
        'PESO kg': '78–83',
      },
      {
        TAM: 'GG',
        'COMPR.': '75–78',
        'LARG.': '55–57',
        ALTURA: '182–190',
        'PESO kg': '83–90',
      },
      {
        TAM: '2XL',
        'COMPR.': '78–81',
        'LARG.': '57–59',
        ALTURA: '190–195',
        'PESO kg': '90–97',
      },
      {
        TAM: '3XL',
        'COMPR.': '81–83',
        'LARG.': '59–61',
        ALTURA: '192–197',
        'PESO kg': '97–104',
      },
    ],
  },
  {
    id: 'feminino',
    label: 'Feminino',
    columns: ['TAM', 'COMPR.', 'LARG.', 'ALTURA'],
    rows: [
      { TAM: 'P', 'COMPR.': '61–63', 'LARG.': '40–41', ALTURA: '150–160' },
      { TAM: 'M', 'COMPR.': '63–66', 'LARG.': '41–44', ALTURA: '160–165' },
      { TAM: 'G', 'COMPR.': '66–69', 'LARG.': '44–47', ALTURA: '165–170' },
      { TAM: 'GG', 'COMPR.': '69–71', 'LARG.': '47–50', ALTURA: '170–175' },
    ],
  },
  {
    id: 'infantil',
    label: 'Infantil',
    columns: ['TAM', 'IDADE', 'LARG.', 'ALTURA', 'COMPR.'],
    rows: [
      {
        TAM: '16',
        IDADE: '3–4 anos',
        'LARG.': '35–37',
        ALTURA: '95–105',
        'COMPR.': '44–47',
      },
      {
        TAM: '18',
        IDADE: '4–5 anos',
        'LARG.': '37–39',
        ALTURA: '105–115',
        'COMPR.': '47–50',
      },
      {
        TAM: '20',
        IDADE: '5–8 anos',
        'LARG.': '39–41',
        ALTURA: '115–125',
        'COMPR.': '50–53',
      },
      {
        TAM: '22',
        IDADE: '6–7 anos',
        'LARG.': '41–43',
        ALTURA: '125–135',
        'COMPR.': '53–56',
      },
      {
        TAM: '24',
        IDADE: '8–9 anos',
        'LARG.': '43–45',
        ALTURA: '135–145',
        'COMPR.': '56–59',
      },
      {
        TAM: '25',
        IDADE: '10–11 anos',
        'LARG.': '45–47',
        ALTURA: '145–155',
        'COMPR.': '59–62',
      },
      {
        TAM: '28',
        IDADE: '12–13 anos',
        'LARG.': '47–49',
        ALTURA: '155–165',
        'COMPR.': '62–65',
      },
    ],
  },
  {
    id: 'nba',
    label: 'NBA / Basquete',
    columns: ['TAM', 'COMPR.', 'BUSTO', 'OMBROS', 'ALTURA', 'PESO lbs'],
    rows: [
      {
        TAM: 'P',
        'COMPR.': '70',
        BUSTO: '98',
        OMBROS: '35',
        ALTURA: '160–170',
        'PESO lbs': '90–115',
      },
      {
        TAM: 'M',
        'COMPR.': '72',
        BUSTO: '106',
        OMBROS: '37',
        ALTURA: '168–175',
        'PESO lbs': '115–135',
      },
      {
        TAM: 'G',
        'COMPR.': '75',
        BUSTO: '112',
        OMBROS: '39',
        ALTURA: '172–180',
        'PESO lbs': '145–165',
      },
      {
        TAM: 'GG',
        'COMPR.': '77',
        BUSTO: '120',
        OMBROS: '41',
        ALTURA: '178–185',
        'PESO lbs': '165–185',
      },
      {
        TAM: '2XL',
        'COMPR.': '80',
        BUSTO: '130',
        OMBROS: '44',
        ALTURA: '183–200',
        'PESO lbs': '180–210',
      },
    ],
  },
]

/** Catálogos extras (treino, infantil, agasalhos) */
export const EXTRA_CATALOGS = [
  {
    icon: '🏃',
    label: 'Conjuntos de Treino',
    sub: 'Shorts + camisa, conjuntos completos',
    url: 'https://photos.google.com/share/AF1QipOgOTgEvIcox403uBvAqPHDKPT7a4xmHo1LbRMV1-8Y1_tyi4K3BXtqMy7rs9sC2A?key=SmZabDhRZ0lxV2czNjg2c3plMENkdDFhdlJTTkd3',
    highlight: true,
  },
  {
    icon: 'shirt',
    label: 'Kit Infantil',
    sub: 'Camisa + shorts · Tamanhos 16 ao 28',
    url: 'https://photos.google.com/share/AF1QipNzO9O14qDltaCwg-UrQmxIq_u9erocoR2-_93SdGTwGUZes9-KnHLEDRkoTE3vmw?key=YnItTlYydGhJVi0yVmswZVFCWDJkdm5RMHRVRnl3',
    highlight: false,
  },
  {
    icon: 'jacket',
    label: 'Agasalhos',
    sub: 'Jaquetas e moletons dos times',
    url: 'https://photos.google.com/share/AF1QipMdBWMkXWe9hPIUG9PdKiLiooARy3LtXSFEz4eIGRs-QrH4yCrZHLuTFU79_klNvQ?key=NlY4UElsR2VnX2Y0NjlXeDhwcWUwdFJ1S3IyVzdB',
    highlight: false,
  },
] as const
