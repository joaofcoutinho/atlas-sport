import type { Seller, SellerId } from '@/types'

export const SELLERS: Record<SellerId, Seller> = {
  arthur: {
    name: 'Arthur',
    phone: process.env.NEXT_PUBLIC_WA_ARTHUR ?? '552799994338',
  },
  abner: {
    name: 'Abner',
    phone: process.env.NEXT_PUBLIC_WA_ABNER ?? '552799635262',
  },
}

interface OrderPayload {
  teamName: string
  typeName?: string | null
  size?: string | null
  price?: number | null
}

/**
 * Gera a URL do WhatsApp com a mensagem de pedido pré-preenchida.
 * Campos não selecionados entram como "A definir".
 */
export function buildWhatsAppUrl(
  seller: SellerId,
  { teamName, typeName, size, price }: OrderPayload,
): string {
  const modelo = typeName ?? 'A definir'
  const tamanho = size ?? 'A definir'
  const valor = typeof price === 'number' ? `R$${price}` : 'A definir'

  const msg =
    `Olá! Quero fazer um pedido na Atlas Sports 🛒\n\n` +
    `👕 *Time:* ${teamName}\n` +
    `🎽 *Modelo:* ${modelo}\n` +
    `📏 *Tamanho:* ${tamanho}\n` +
    `💰 *Valor:* ${valor}\n\n` +
    `Vi no catálogo! Pode me ajudar?`

  return `https://wa.me/${SELLERS[seller].phone}?text=${encodeURIComponent(msg)}`
}

/** Mensagem genérica de contato (sem time específico). */
export function buildContactUrl(
  seller: SellerId,
  message = 'Olá! Vim pelo site da Atlas Sports e quero saber mais. 👕',
): string {
  return `https://wa.me/${SELLERS[seller].phone}?text=${encodeURIComponent(message)}`
}
