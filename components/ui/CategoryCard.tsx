'use client'

import Image from 'next/image'
import type { ShowcaseCategory } from '@/data/showcase'

interface CategoryCardProps {
  category: ShowcaseCategory
}

/**
 * Card grande de categoria — foto real ao fundo.
 * Ao clicar, rola até o catálogo e filtra por essa categoria.
 */
export function CategoryCard({ category }: CategoryCardProps) {
  const handleClick = () => {
    window.dispatchEvent(
      new CustomEvent('atlas:category', { detail: category.id }),
    )
    document
      .getElementById('catalogo')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Ver catálogo de ${category.label}`}
      className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink text-left"
    >
      <Image
        src={category.photo}
        alt={`Camisas — ${category.label}`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
        className="object-cover opacity-90 transition-transform duration-500 ease-spring group-hover:scale-[1.06]"
        unoptimized
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5" />

      <div className="absolute inset-0 flex flex-col justify-end gap-1 p-5">
        <span className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-white/65">
          {category.sub}
        </span>
        <h3 className="font-display text-[1.4rem] leading-[1] text-white sm:text-[2rem] sm:leading-[0.95]">
          {category.label}
        </h3>
        <span className="mt-2 flex items-center gap-1.5 text-[0.8rem] font-semibold text-white">
          Ver catálogo
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>

      <span className="absolute right-4 top-4 h-2 w-2 bg-blue" aria-hidden="true" />
    </button>
  )
}
