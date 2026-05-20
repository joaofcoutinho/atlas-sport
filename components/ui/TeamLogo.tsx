'use client'

import Image from 'next/image'
import { useState } from 'react'

const CDN = 'https://atlas-sports.netlify.app/assets/logos'

interface TeamLogoProps {
  logo: string
  name: string
  size?: number
  className?: string
}

/**
 * Logo do time servido pelo CDN do site atual.
 * Em caso de falha de carregamento, exibe a inicial do time num box estilizado.
 */
export function TeamLogo({ logo, name, size = 64, className }: TeamLogoProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span
        className={`flex items-center justify-center rounded-md bg-bg3 font-display text-gold ${className ?? ''}`}
        style={{ width: size, height: size, fontSize: size * 0.42 }}
        aria-hidden="true"
      >
        {name.charAt(0)}
      </span>
    )
  }

  return (
    <Image
      src={`${CDN}/${logo}.png`}
      alt={`Escudo ${name}`}
      width={size}
      height={size}
      className={`object-contain ${className ?? ''}`}
      onError={() => setFailed(true)}
      unoptimized
    />
  )
}
