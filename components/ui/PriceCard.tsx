'use client'

import { useModal } from '@/hooks/useModal'
import { SHIRT_TYPES, type PriceModel } from '@/data/pricing'
import type { ShirtType } from '@/types'
import { ModelIcon } from '@/components/icons/ApparelIcons'

interface PriceCardProps {
  model: PriceModel
}

function resolvePresetType(model: PriceModel): ShirtType | null {
  if (!model.presetType) return null
  const pool =
    model.presetCategory === 'nba' ? SHIRT_TYPES.nba : SHIRT_TYPES.default
  return pool.find((t) => t.name === model.presetType) ?? null
}

/** Linha da tabela de preços: modelo + descrição à esquerda, valor + ação à direita. */
export function PriceCard({ model }: PriceCardProps) {
  const { openPicker } = useModal()
  const actionLabel =
    model.action === 'modal' ? 'Montar pedido' : 'Ver catálogo'

  const content = (
    <>
      {/* Ícone + modelo + descrição */}
      <div className="flex flex-1 items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue/10 text-blue">
          <ModelIcon name={model.icon} size={22} />
        </span>
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-[1.5rem] leading-none text-ink">
              {model.name}
            </h3>
            {model.bestSeller && (
              <span className="rounded-full bg-blue px-2.5 py-[3px] text-[0.58rem] font-bold uppercase tracking-[0.12em] text-white">
                Mais vendida
              </span>
            )}
          </div>
          <p className="text-[0.84rem] leading-relaxed text-ink2">
            {model.description}
          </p>
        </div>
      </div>

      {/* Valor + ação */}
      <div className="flex items-center justify-between gap-6 pl-16 sm:w-[260px] sm:shrink-0 sm:pl-0">
        <div className="flex items-baseline gap-1">
          <span className="text-[0.95rem] font-semibold text-ink2">R$</span>
          <span className="font-display text-[1.85rem] leading-[0.85] text-ink sm:text-[2.7rem] sm:leading-[0.8]">
            {model.price}
          </span>
        </div>
        <span className="flex items-center gap-1.5 text-[0.82rem] font-semibold text-blue">
          {actionLabel}
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </>
  )

  const base =
    'group flex w-full flex-col gap-3 border-b border-ink/15 px-3 py-6 text-left transition-colors duration-150 hover:bg-ink/[0.035] sm:flex-row sm:items-center sm:gap-8'
  const accent = model.bestSeller ? ' bg-blue/[0.05]' : ''

  if (model.action === 'catalog' && model.catalogUrl) {
    return (
      <a
        href={model.catalogUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={base + accent}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={() => openPicker(resolvePresetType(model))}
      className={base + accent}
    >
      {content}
    </button>
  )
}
