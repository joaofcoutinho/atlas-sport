import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'
import { ModalProvider } from '@/hooks/useModal'
import { OrderModal } from '@/components/ui/OrderModal'

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://atlas-sports.netlify.app'),
  title: {
    default: 'Atlas Sports — Camisas Esportivas Premium',
    template: '%s · Atlas Sports',
  },
  description:
    'Camisas de futebol e basquete premium. +200 times, modelos Fã, Player e Retrô a partir de R$150. Customização grátis e desconto progressivo.',
  keywords: [
    'camisas de futebol',
    'camisas esportivas',
    'manto premium',
    'Atlas Sports',
    'camisa player version',
    'camisa retrô',
    'camisa NBA',
  ],
  authors: [{ name: 'Atlas Sports' }],
  openGraph: {
    title: 'Atlas Sports — Camisas Esportivas Premium',
    description:
      '+200 times · Modelos Fã, Player e Retrô a partir de R$150 · Customização grátis.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Atlas Sports',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>
        <ModalProvider>
          {children}
          <OrderModal />
        </ModalProvider>
      </body>
    </html>
  )
}
