'use client'

import Image from 'next/image'
import { useModal } from '@/hooks/useModal'
import { buildContactUrl } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { INSTAGRAM_URL } from './Navbar'

const LOGO_SRC = 'https://atlas-sports.netlify.app/assets/atlas-logo.png'

const NAV_LINKS = [
  { label: 'Sobre a marca', href: '#sobre' },
  { label: 'Preços', href: '#precos' },
  { label: 'Guia de medidas', href: '#medidas' },
  { label: 'Catálogo completo', href: '#catalogo' },
]

export function Footer() {
  const { openPicker } = useModal()

  return (
    <footer className="border-t border-white/10 bg-bg">
      <div className="container-x grid gap-12 pb-14 pt-28 sm:grid-cols-2 sm:py-16 lg:grid-cols-[1.6fr_1fr_1fr]">
        {/* Marca */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2.5">
            <Image
              src={LOGO_SRC}
              alt="Atlas Sports"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
              unoptimized
            />
            <span className="font-display text-xl leading-none text-white">
              ATLAS SPORTS
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-gray">
            Camisas esportivas premium de futebol e basquete. Mais de 200
            times, com fotos 100% reais e customização grátis no primeiro
            pedido.
          </p>
          <button
            type="button"
            onClick={() => openPicker()}
            className="btn-gold mt-1 self-start"
          >
            Montar meu pedido
          </button>
        </div>

        {/* Atendimento */}
        <div className="flex flex-col gap-3">
          <h3 className="eyebrow text-gray">Atendimento</h3>
          <div className="flex flex-col">
            {(['arthur', 'abner'] as const).map((seller) => (
              <a
                key={seller}
                href={buildContactUrl(seller)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 border-t border-white/10 py-3 text-sm text-gray transition-colors hover:text-white"
              >
                <WhatsAppIcon size={15} className="text-green" />
                {seller === 'arthur' ? 'Pedir com Arthur' : 'Pedir com Abner'}
                <span
                  aria-hidden="true"
                  className="ml-auto transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Navegação */}
        <div className="flex flex-col gap-3">
          <h3 className="eyebrow text-gray">Navegação</h3>
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block border-t border-white/10 py-3 text-sm text-gray transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block border-t border-white/10 py-3 text-sm text-gray transition-colors hover:text-white"
              >
                Instagram · @atlas_sporta01
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-1.5 py-6 text-center text-xs text-gray sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Atlas Sports. Todos os direitos
            reservados.
          </p>
          <p>Customização grátis no primeiro pedido</p>
        </div>
      </div>
    </footer>
  )
}
