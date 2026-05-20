'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useModal } from '@/hooks/useModal'
import { buildContactUrl } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

export const INSTAGRAM_URL = 'https://instagram.com/atlas_sporta01'
const LOGO_SRC = 'https://atlas-sports.netlify.app/assets/atlas-logo.png'

const NAV_LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Preços', href: '#precos' },
  { label: 'Medidas', href: '#medidas' },
  { label: 'Catálogo', href: '#catalogo' },
] as const

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Navbar() {
  const { openPicker } = useModal()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-[8000] border-b border-[#1d1d1d] bg-bg">
      <nav className="container-x flex h-[72px] items-center justify-between">
        {/* Logo */}
        <a href="#topo" className="flex items-center gap-2 sm:gap-2.5">
          <Image
            src={LOGO_SRC}
            alt="Atlas Sports"
            width={40}
            height={40}
            className="h-8 w-8 object-contain sm:h-9 sm:w-9"
            unoptimized
          />
          <span className="font-display text-xl leading-none text-white sm:text-2xl">
            ATLAS <span className="text-gold">SPORTS</span>
          </span>
        </a>

        {/* Links desktop */}
        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/75 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-white/75 transition-colors hover:text-gold"
          >
            <InstagramIcon />
            Instagram
          </a>
        </div>

        {/* CTA + hambúrguer */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <button
              type="button"
              onClick={() => openPicker()}
              className="btn-gold"
            >
              Pedir Agora
            </button>
          </div>
          <button
            type="button"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md border border-[#2a2a2a] lg:hidden"
          >
            <span
              className={`h-0.5 w-5 bg-white transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </nav>

      {/* Menu mobile fullscreen */}
      {menuOpen && (
        <div className="fixed inset-0 top-[72px] z-[7999] flex flex-col gap-1 overflow-y-auto bg-bg px-6 pb-10 pt-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#1a1a1a] py-3.5 font-display text-2xl text-white transition-colors hover:text-gold sm:text-3xl"
            >
              {link.label}
            </a>
          ))}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="border-b border-[#1a1a1a] py-3.5 font-display text-2xl text-white transition-colors hover:text-gold sm:text-3xl"
          >
            Instagram
          </a>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              openPicker()
            }}
            className="btn-gold mt-6 w-full"
          >
            Pedir Agora
          </button>

          <div className="mt-3 flex flex-col gap-2.5">
            <a
              href={buildContactUrl('arthur')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa"
            >
              <WhatsAppIcon size={18} />
              WhatsApp Arthur
            </a>
            <a
              href={buildContactUrl('abner')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa-outline"
            >
              <WhatsAppIcon size={18} />
              WhatsApp Abner
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
