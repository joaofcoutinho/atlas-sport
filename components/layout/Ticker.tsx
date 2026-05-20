const TICKER_ITEMS = [
  'Futebol premium',
  'Basquete NBA',
  'Customização grátis',
  'Entrega para todo o Brasil',
  '+200 times',
  'Desconto progressivo',
  'Fotos 100% reais',
]

export function Ticker() {
  const loop = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="overflow-hidden border-y border-white/10 bg-bg py-3.5">
      <div className="flex w-max animate-ticker">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-7 pr-7 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gray"
          >
            {item}
            <span className="h-1 w-1 rotate-45 bg-blue" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}
