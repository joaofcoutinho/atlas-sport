import { FEATURED_PRODUCTS } from '@/data/featured'
import { FeaturedCard } from '@/components/ui/FeaturedCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function FeaturedSection() {
  return (
    <section className="section-pad bg-bg">
      <div className="container-x flex flex-col gap-12">
        <SectionHeading
          index="02"
          label="Mais pedidos"
          title="Seleções em alta"
          subtitle="Fotos reais dos mantos mais desejados da temporada. Deslize o carrossel e toque para montar o seu pedido."
          theme="dark"
        />

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-7 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((product) => (
            <FeaturedCard
              key={`${product.team.category}-${product.team.name}`}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
