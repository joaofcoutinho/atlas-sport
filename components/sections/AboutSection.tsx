import { SectionHeading } from '@/components/ui/SectionHeading'
import { CategoryCard } from '@/components/ui/CategoryCard'
import { SHOWCASE_CATEGORIES } from '@/data/showcase'

const DIFFERENTIALS = [
  'Fotos 100% reais — nunca usamos prints',
  'Tecido profissional e acabamento premium',
  'Customização grátis no primeiro pedido',
  'Desconto progressivo por quantidade',
  '+200 times de futebol e basquete',
  'Entrega rápida para todo o Brasil',
]

export function AboutSection() {
  return (
    <section id="sobre" className="section-pad bg-paper text-ink">
      <div className="container-x flex flex-col gap-14">
        <SectionHeading
          index="01"
          label="Sobre a marca"
          title="Mais que uma camisa, uma identidade"
          theme="light"
        />

        {/* Texto da marca + diferenciais */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <p className="border-t border-ink/12 pt-3.5 text-lg leading-relaxed text-ink sm:text-xl">
            A Atlas Sports nasceu para vestir torcedores de verdade. Cada
            manto é selecionado pela qualidade, fotografado de verdade e
            entregue com o acabamento que o seu time merece — sem
            intermediários e sem surpresas.
          </p>

          <ul className="flex flex-col">
            {DIFFERENTIALS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border-t border-ink/12 py-3.5 text-sm text-ink"
              >
                <span className="h-1.5 w-1.5 shrink-0 bg-blue" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Categorias */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-ink/20" />
            <span className="eyebrow text-ink2">Navegue por categoria</span>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SHOWCASE_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
