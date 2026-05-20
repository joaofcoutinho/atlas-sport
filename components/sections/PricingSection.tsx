import { PRICE_MODELS, DISCOUNTS } from '@/data/pricing'
import { PriceCard } from '@/components/ui/PriceCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function PricingSection() {
  return (
    <section id="precos" className="section-pad bg-paper text-ink">
      <div className="container-x flex flex-col gap-14">
        <SectionHeading
          index="03"
          label="Tabela de preços"
          title="Preço justo, qualidade premium"
          subtitle="Valores fixos por modelo, sem letra miúda. Toque em qualquer linha para montar o pedido."
          theme="light"
        />

        {/* Lista de modelos */}
        <div className="flex flex-col">
          <div className="hidden items-center justify-between border-b border-ink/25 px-3 pb-2.5 sm:flex">
            <span className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ink2">
              Modelo
            </span>
            <span className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ink2 sm:w-[260px]">
              Valor unitário
            </span>
          </div>

          {PRICE_MODELS.map((model) => (
            <PriceCard key={model.name} model={model} />
          ))}
        </div>

        {/* Customização grátis — faixa de destaque */}
        <div className="flex flex-col gap-5 rounded-2xl bg-blue px-7 py-7 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display text-[1.8rem] leading-none">
              Customização grátis
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-white/85">
              Nome e número do seu jeito, inclusos no primeiro pedido — sem
              custo adicional.
            </p>
          </div>
          <span className="font-display text-5xl leading-none">GRÁTIS</span>
        </div>

        {/* Desconto progressivo */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display text-2xl leading-none text-ink">
              Desconto progressivo
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-ink2">
              Quanto mais camisas no mesmo pedido, menor o valor por
              unidade.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {DISCOUNTS.map((tier, i) => (
              <div
                key={tier.qty}
                className="flex flex-col gap-3 bg-paper p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[0.7rem] font-bold uppercase tracking-wider text-ink2">
                    Nível {i + 1}
                  </span>
                  {i === DISCOUNTS.length - 1 && (
                    <span className="rounded-full bg-blue px-2 py-[2px] text-[0.56rem] font-bold uppercase tracking-wider text-white">
                      Melhor
                    </span>
                  )}
                </div>
                <span className="text-sm font-semibold text-ink">
                  {tier.qty}
                </span>
                <span
                  className={`font-display text-[2.6rem] leading-[0.8] ${
                    tier.discount ? 'text-blue' : 'text-ink'
                  }`}
                >
                  {tier.discount ?? 'Base'}
                </span>
                <span className="border-t border-ink/12 pt-2.5 text-[0.8rem] text-ink2">
                  {tier.example}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
