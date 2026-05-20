'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

interface ProductCarouselProps {
  images: string[]
  alt: string
}

/** Intervalo entre fotos durante o hover (ms). */
const AUTOPLAY_MS = 850

/** Carrossel — passa as fotos automaticamente enquanto o mouse está em cima. */
export function ProductCarousel({ images, alt }: ProductCarouselProps) {
  const [index, setIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const count = images.length

  const stopAuto = () => {
    if (timer.current) {
      clearInterval(timer.current)
      timer.current = null
    }
  }

  // Limpa o timer ao desmontar.
  useEffect(() => stopAuto, [])

  if (count === 0) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center bg-bg3 text-xs text-gray">
        Sem fotos
      </div>
    )
  }

  const go = (next: number) => setIndex(((next % count) + count) % count)

  const startAuto = () => {
    if (count <= 1 || timer.current) return
    timer.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % count)
    }, AUTOPLAY_MS)
  }

  const handleLeave = () => {
    stopAuto()
    setIndex(0)
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 40) go(delta < 0 ? index + 1 : index - 1)
    touchStartX.current = null
  }

  return (
    <div
      className="group/c relative aspect-[4/5] overflow-hidden bg-bg3"
      onMouseEnter={startAuto}
      onMouseLeave={handleLeave}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="flex h-full transition-transform duration-500 ease-spring"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={src} className="relative h-full w-full shrink-0">
            <Image
              src={src}
              alt={`${alt} — foto ${i + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, 300px"
              className="object-cover transition-transform duration-[600ms] ease-spring group-hover:scale-[1.045]"
              unoptimized
            />
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Foto anterior"
            onClick={(e) => {
              e.stopPropagation()
              stopAuto()
              go(index - 1)
            }}
            className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-base text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 hover:bg-black/80 group-hover/c:opacity-100"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Próxima foto"
            onClick={(e) => {
              e.stopPropagation()
              stopAuto()
              go(index + 1)
            }}
            className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-base text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 hover:bg-black/80 group-hover/c:opacity-100"
          >
            ›
          </button>

          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5 opacity-0 transition-opacity duration-200 group-hover/c:opacity-100 max-sm:opacity-100">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Ir para foto ${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation()
                  stopAuto()
                  go(i)
                }}
                className={`h-1.5 w-1.5 rounded-full transition-all duration-200 ${
                  i === index ? 'scale-110 bg-white' : 'bg-white/45'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
