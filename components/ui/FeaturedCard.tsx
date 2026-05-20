'use client'

import { useModal } from '@/hooks/useModal'
import type { FeaturedProduct } from '@/data/featured'
import { ProductCarousel } from './ProductCarousel'

interface FeaturedCardProps {
  product: FeaturedProduct
}

/** Card de produto clean — a foto domina, texto enxuto abaixo. */
export function FeaturedCard({ product }: FeaturedCardProps) {
  const { openModal } = useModal()
  const { team, badge, priceFrom, photos } = product

  const open = () => openModal(team)

  return (
    <div
      onClick={open}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          open()
        }
      }}
      className="group cursor-pointer"
    >
      <div className="overflow-hidden rounded-2xl">
        <ProductCarousel images={photos} alt={`Camisa ${team.name}`} />
      </div>

      <div className="mt-3.5 flex flex-col gap-0.5">
        <h3 className="text-[0.98rem] font-semibold leading-snug text-white">
          {team.name}
        </h3>
        <p className="text-[0.85rem] text-gray">{badge}</p>
        <p className="mt-1.5 text-[0.9rem] font-medium text-white">
          <span className="font-normal text-gray">A partir de </span>
          R${priceFrom}
        </p>
      </div>
    </div>
  )
}
