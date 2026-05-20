'use client'

import Image from 'next/image'
import { useModal } from '@/hooks/useModal'

const STATS = [
  { value: '+200', label: 'Times no catálogo' },
  { value: 'R$150', label: 'A partir de' },
  { value: '100%', label: 'Fotos reais, sem prints' },
]

/** Fotos de estúdio (Manchester United e Chelsea) — exclusivas do hero. */
const HERO_MAIN = '/jerseys/hero-1.jpg'
const HERO_SECONDARY = '/jerseys/hero-2.jpg'

export function Hero() {
  const { openPicker } = useModal()

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-bg pb-24 pt-[124px] sm:pt-[150px]"
    >
      {/* Fundo — estádio */}
      <Image
        src="/fundo-hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/[0.72] via-bg/[0.85] to-bg/[0.96]" />

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr]">
        {/* Texto */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.3rem)] leading-[1.1] text-white">
            <span className="block overflow-hidden">
              <span className="hero-line hero-line-1">Vista o manto.</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line hero-line-2">Domine o jogo.</span>
            </span>
          </h1>

          <p className="reveal reveal-3 mt-6 max-w-md text-[0.95rem] leading-relaxed text-gray">
            Mantos de futebol e basquete com acabamento profissional.
            Modelos Fã, Player e Retrô de mais de 200 times, com
            customização grátis no primeiro pedido.
          </p>

          <div className="reveal reveal-4 mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <button
              type="button"
              onClick={() => openPicker()}
              className="btn-gold"
            >
              Montar meu pedido
            </button>
            <a href="#catalogo" className="cta-link text-white">
              Ver catálogo completo
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="reveal reveal-5 mt-12 flex w-full max-w-md">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-1 flex-col gap-1.5 ${
                  i > 0 ? 'border-l border-white/10 pl-5' : ''
                } ${i < STATS.length - 1 ? 'pr-5' : ''}`}
              >
                <span className="font-display text-3xl leading-none text-white">
                  {stat.value}
                </span>
                <span className="text-[0.68rem] leading-tight text-gray">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Composição de fotos reais — oculta no mobile */}
        <div className="reveal-img relative mx-auto hidden w-full max-w-[440px] lg:mx-0 lg:block">
          <div className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-2xl bg-bg2">
            <Image
              src={HERO_MAIN}
              alt="Camisa do Manchester United"
              fill
              sizes="(max-width: 1024px) 80vw, 360px"
              className="object-cover"
              priority
              unoptimized
            />
          </div>

          <div className="absolute -bottom-7 right-0 aspect-square w-[46%] overflow-hidden rounded-2xl border-[6px] border-bg bg-bg2">
            <Image
              src={HERO_SECONDARY}
              alt="Camisa do Chelsea"
              fill
              sizes="(max-width: 1024px) 40vw, 200px"
              className="object-cover"
              unoptimized
            />
          </div>

          <span className="absolute left-0 top-5 -translate-x-3 rounded-md bg-blue px-2.5 py-1 font-display text-sm tracking-wide text-white">
            Coleção 25/26
          </span>
        </div>
      </div>
    </section>
  )
}
