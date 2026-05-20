interface ModelIconProps {
  /** 'shirt' | 'basketball' | 'jacket' */
  name: string
  size?: number
  className?: string
}

/** Ícones de linha (estilo Lucide) para os modelos da tabela de preços. */
export function ModelIcon({ name, size = 22, className }: ModelIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  }

  if (name === 'basketball') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
        <path d="M5.6 5.6c3.6 2.6 3.6 10.2 0 12.8" />
        <path d="M18.4 5.6c-3.6 2.6-3.6 10.2 0 12.8" />
      </svg>
    )
  }

  if (name === 'jacket') {
    return (
      <svg {...common}>
        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
        <path d="M12 6v14" />
      </svg>
    )
  }

  // shirt (padrão)
  return (
    <svg {...common}>
      <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
    </svg>
  )
}
