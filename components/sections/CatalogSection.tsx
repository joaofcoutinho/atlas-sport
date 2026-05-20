'use client'

import { useEffect } from 'react'
import { CATEGORIES, TEAMS } from '@/data/teams'
import type { CategoryId } from '@/types'
import { EXTRA_CATALOGS } from '@/data/pricing'
import { useSearch } from '@/hooks/useSearch'
import { buildContactUrl } from '@/lib/whatsapp'
import { TeamCard } from '@/components/ui/TeamCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

export function CatalogSection() {
  const { query, setQuery, category, setCategory, results, isSearching } =
    useSearch(TEAMS, 'selecoes')

  // Permite que os cards de categoria (seção "Sobre a marca") filtrem o catálogo.
  useEffect(() => {
    const onSelectCategory = (e: Event) => {
      const id = (e as CustomEvent<CategoryId>).detail
      setQuery('')
      setCategory(id)
    }
    window.addEventListener('atlas:category', onSelectCategory)
    return () => window.removeEventListener('atlas:category', onSelectCategory)
  }, [setCategory, setQuery])

  const activeCategory = CATEGORIES.find((c) => c.id === category)
  const counterLabel = isSearching
    ? `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'} para “${query}”`
    : `${results.length} times em ${activeCategory?.label ?? ''}`

  return (
    <section id="catalogo" className="section-pad bg-paper text-ink">
      <div className="container-x flex flex-col gap-10">
        <SectionHeading
          index="05"
          label="Catálogo completo"
          title="Mais de 200 times, um só lugar"
          subtitle="Navegue por categoria ou busque pelo nome. Toque no time para montar o pedido."
          theme="light"
        />

        {/* Busca */}
        <div className="relative max-w-xl">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink2">
            <SearchIcon />
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar time, seleção ou franquia…"
            className="w-full rounded-lg border border-ink/20 bg-transparent py-3 pl-10 pr-11 text-sm text-ink outline-none transition-colors placeholder:text-ink2 focus:border-ink"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpar busca"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-ink/10 text-sm text-ink2 transition-colors hover:bg-ink/20 hover:text-ink"
            >
              ✕
            </button>
          )}
        </div>

        {/* Categorias — chips roláveis no mobile, quebra de linha no desktop */}
        <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((cat) => {
            const isActive = category === cat.id && !isSearching
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-blue bg-blue text-white'
                    : 'border-ink/15 text-ink2 hover:border-ink/40 hover:text-ink'
                }`}
              >
                {cat.label}
                <span
                  className={`text-[0.66rem] ${isActive ? 'text-white/75' : 'text-ink2'}`}
                >
                  {cat.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Contador */}
        <p className="-mt-2 text-xs font-medium uppercase tracking-wider text-ink2">
          {counterLabel}
        </p>

        {/* Grid de times */}
        {results.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-3">
            {results.map((team) => (
              <TeamCard
                key={`${team.category}-${team.name}`}
                team={team}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-ink/25 px-6 py-10">
            <div className="flex flex-col gap-1">
              <p className="font-display text-2xl text-ink">
                Não encontramos esse time
              </p>
              <p className="max-w-md text-sm text-ink2">
                Procuramos em todo o catálogo, mas não achamos “{query}”.
                Fale com a gente — conseguimos quase qualquer manto sob
                encomenda.
              </p>
            </div>
            <a
              href={buildContactUrl(
                'arthur',
                `Olá! Procurei "${query}" no catálogo da Atlas Sports e não encontrei. Vocês conseguem? 👕`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa"
            >
              <WhatsAppIcon size={18} />
              Pedir esse time no WhatsApp
            </a>
          </div>
        )}

        {/* Extras */}
        <div className="mt-6 flex flex-col gap-5">
          <h3 className="font-display text-xl tracking-wide text-ink">
            Catálogos extras
          </h3>
          <div className="grid grid-cols-1 overflow-hidden rounded-xl border-l border-t border-ink/12 sm:grid-cols-2 lg:grid-cols-4">
            {EXTRA_CATALOGS.map((extra) => (
              <a
                key={extra.label}
                href={extra.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 border-b border-r border-ink/12 p-6 transition-colors hover:bg-ink/[0.03]"
              >
                <h4 className="font-display text-xl text-ink">
                  {extra.label}
                </h4>
                <p className="flex-1 text-xs leading-relaxed text-ink2">
                  {extra.sub}
                </p>
                <span className="cta-link mt-2">
                  Abrir catálogo
                  <span aria-hidden="true">→</span>
                </span>
              </a>
            ))}

            {/* 4º — não achou o time */}
            <a
              href={buildContactUrl(
                'arthur',
                'Olá! Não achei meu time no catálogo da Atlas Sports. Podem me ajudar? 👕',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 border-b border-r border-ink/12 p-6 transition-colors hover:bg-ink/[0.03]"
            >
              <h4 className="font-display text-xl text-ink">
                Não achou seu time?
              </h4>
              <p className="flex-1 text-xs leading-relaxed text-ink2">
                Chama no WhatsApp — conseguimos mantos sob encomenda.
              </p>
              <span className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-green">
                Falar com Arthur
                <span aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
