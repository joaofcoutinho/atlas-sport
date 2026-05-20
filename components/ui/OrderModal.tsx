'use client'

import { useEffect, useMemo, useState } from 'react'
import { useModal } from '@/hooks/useModal'
import { CATEGORIES, TEAMS } from '@/data/teams'
import { SHIRT_TYPES, SIZES } from '@/data/pricing'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import type { ShirtType, Team } from '@/types'
import { TeamLogo } from './TeamLogo'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim()
}

const CATEGORY_LABEL = new Map(CATEGORIES.map((c) => [c.id, c.label]))

export function OrderModal() {
  const {
    modalState,
    closeModal,
    selectTeam,
    clearTeam,
    selectType,
    selectSize,
  } = useModal()
  const { isOpen, team, selectedType, selectedSize } = modalState
  const [pickerQuery, setPickerQuery] = useState('')

  // Fecha com ESC + trava o scroll do body enquanto aberto.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    document.body.classList.add('no-scroll')
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('no-scroll')
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, closeModal])

  // Limpa a busca do seletor sempre que o modal abre/fecha.
  useEffect(() => {
    if (!isOpen) setPickerQuery('')
  }, [isOpen])

  const isNba = team?.category === 'nba'
  const availableTypes: ShirtType[] = isNba
    ? SHIRT_TYPES.nba
    : SHIRT_TYPES.default
  const availableSizes: string[] = isNba ? SIZES.nba : SIZES.default

  // Tipo "efetivo": ignora preset que não exista na categoria do time.
  const effectiveType = useMemo<ShirtType | null>(() => {
    if (!selectedType) return null
    return availableTypes.find((t) => t.name === selectedType.name) ?? null
  }, [selectedType, availableTypes])

  const pickerResults = useMemo<Team[]>(() => {
    const q = normalize(pickerQuery)
    if (!q) return TEAMS.slice(0, 60)
    return TEAMS.filter((t) => normalize(t.name).includes(q)).slice(0, 80)
  }, [pickerQuery])

  if (!isOpen) return null

  const totalPrice = effectiveType?.price ?? null

  const waPayload = {
    teamName: team?.name ?? 'A definir',
    typeName: effectiveType?.name ?? null,
    size: selectedSize,
    price: totalPrice,
  }

  return (
    <div
      className="modal-overlay fixed inset-0 z-[9500] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center"
      onClick={closeModal}
      role="presentation"
    >
      <div
        className="modal-panel relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-xl border border-white/12 bg-bg2 sm:max-h-[88vh] sm:w-[520px] sm:rounded-lg"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Fazer pedido"
      >
        {/* Handle bar (mobile) */}
        <div className="flex justify-center pt-3 sm:hidden">
          <span className="h-1.5 w-12 rounded-full bg-[#3a3a3a]" />
        </div>

        {/* Botão fechar */}
        <button
          type="button"
          onClick={closeModal}
          aria-label="Fechar"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-bg3 text-lg text-gray transition-colors hover:bg-[#2a2a2a] hover:text-white"
        >
          ✕
        </button>

        <div className="overflow-y-auto px-5 pb-6 pt-5 sm:px-6">
          {team ? (
            <OrderForm
              team={team}
              availableTypes={availableTypes}
              availableSizes={availableSizes}
              effectiveType={effectiveType}
              selectedSize={selectedSize}
              totalPrice={totalPrice}
              onChangeTeam={clearTeam}
              onSelectType={selectType}
              onSelectSize={selectSize}
              waPayload={waPayload}
            />
          ) : (
            <TeamPicker
              query={pickerQuery}
              onQuery={setPickerQuery}
              results={pickerResults}
              onPick={selectTeam}
            />
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Seletor de times (quando o modal abre sem time)                  */
/* ---------------------------------------------------------------- */
function TeamPicker({
  query,
  onQuery,
  results,
  onPick,
}: {
  query: string
  onQuery: (v: string) => void
  results: Team[]
  onPick: (team: Team) => void
}) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="eyebrow">Passo 1</p>
        <h2 className="font-display text-3xl leading-none text-white">
          Escolha seu time
        </h2>
      </div>

      <input
        type="search"
        autoFocus
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Buscar time, seleção ou franquia…"
        className="w-full rounded-md border border-[#2a2a2a] bg-bg3 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray focus:border-gold"
      />

      <div className="grid max-h-[46vh] grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4">
        {results.map((t) => (
          <button
            key={`${t.category}-${t.name}`}
            type="button"
            onClick={() => onPick(t)}
            className="group flex flex-col items-center gap-1.5 rounded-md border border-[#1f1f1f] bg-bg p-2.5 transition-all hover:border-gold"
          >
            <TeamLogo logo={t.logo} name={t.name} size={40} />
            <span className="line-clamp-2 text-center text-[0.66rem] leading-tight text-white/80">
              {t.name}
            </span>
          </button>
        ))}
        {results.length === 0 && (
          <p className="col-span-full py-6 text-center text-sm text-gray">
            Nenhum time encontrado para “{query}”.
          </p>
        )}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Formulário de pedido (com time selecionado)                      */
/* ---------------------------------------------------------------- */
function OrderForm({
  team,
  availableTypes,
  availableSizes,
  effectiveType,
  selectedSize,
  totalPrice,
  onChangeTeam,
  onSelectType,
  onSelectSize,
  waPayload,
}: {
  team: Team
  availableTypes: ShirtType[]
  availableSizes: string[]
  effectiveType: ShirtType | null
  selectedSize: string | null
  totalPrice: number | null
  onChangeTeam: () => void
  onSelectType: (t: ShirtType) => void
  onSelectSize: (s: string) => void
  waPayload: {
    teamName: string
    typeName: string | null
    size: string | null
    price: number | null
  }
}) {
  return (
    <div className="flex flex-col gap-5">
      {/* Time selecionado */}
      <div className="flex items-center gap-3">
        <span className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-md bg-bg3">
          <TeamLogo logo={team.logo} name={team.name} size={42} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-display text-2xl leading-none text-white">
            {team.name}
          </h2>
          <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-gold">
            {CATEGORY_LABEL.get(team.category) ?? 'Premium'}
          </span>
        </div>
        <button
          type="button"
          onClick={onChangeTeam}
          className="shrink-0 rounded-md border border-[#2a2a2a] px-3 py-1.5 text-[0.68rem] font-semibold text-gray transition-colors hover:border-gold hover:text-gold"
        >
          Trocar
        </button>
      </div>

      {/* Seleção de modelo */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray">
          Modelo
        </p>
        <div className="grid grid-cols-2 gap-2">
          {availableTypes.map((type) => {
            const active = effectiveType?.name === type.name
            return (
              <button
                key={type.name}
                type="button"
                onClick={() => onSelectType(type)}
                className={`flex flex-col items-start gap-0.5 rounded-md border p-3 text-left transition-all ${
                  active
                    ? 'border-gold bg-gold/10'
                    : 'border-[#2a2a2a] bg-bg3 hover:border-[#444]'
                }`}
              >
                <span className="text-sm font-semibold text-white">
                  {type.name}
                </span>
                <span className="font-display text-xl text-gold">
                  R${type.price}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Seleção de tamanho */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray">
          Tamanho
        </p>
        <div className="flex flex-wrap gap-2">
          {availableSizes.map((size) => {
            const active = selectedSize === size
            return (
              <button
                key={size}
                type="button"
                onClick={() => onSelectSize(size)}
                className={`flex h-11 min-w-[44px] items-center justify-center rounded-md border px-2 text-sm font-semibold transition-all ${
                  active
                    ? 'border-gold bg-gold text-white'
                    : 'border-[#2a2a2a] bg-bg3 text-white/85 hover:border-[#444]'
                }`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </div>

      {/* Preço total */}
      <div className="flex items-center justify-between rounded-md border border-[#262626] bg-bg3 px-4 py-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray">
          Total
        </span>
        <span className="font-display text-3xl leading-none text-gold">
          {totalPrice !== null ? `R$${totalPrice}` : '—'}
        </span>
      </div>

      {/* Ver fotos do produto */}
      {team.catalogUrl && (
        <a
          href={team.catalogUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-link justify-center"
        >
          Ver fotos do produto
          <span aria-hidden="true">→</span>
        </a>
      )}

      {/* Botões WhatsApp */}
      <div className="flex flex-col gap-2.5">
        <a
          href={buildWhatsAppUrl('arthur', waPayload)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-wa"
        >
          <WhatsAppIcon size={18} />
          Pedir com Arthur
        </a>
        <a
          href={buildWhatsAppUrl('abner', waPayload)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-wa-outline"
        >
          <WhatsAppIcon size={18} />
          Pedir com Abner
        </a>
      </div>

      {/* Nota rodapé */}
      <p className="text-center text-[0.7rem] leading-relaxed text-gray">
        Customização grátis no 1º pedido · Desconto progressivo por quantidade.
      </p>
    </div>
  )
}
