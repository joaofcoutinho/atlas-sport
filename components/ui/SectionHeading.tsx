interface SectionHeadingProps {
  index: string
  label: string
  title: string
  subtitle?: string
  theme?: 'dark' | 'light'
}

/**
 * Cabeçalho editorial padrão das seções:
 * índice numerado + filete + rótulo, seguido do título e subtítulo.
 */
export function SectionHeading({
  index,
  label,
  title,
  subtitle,
  theme = 'dark',
}: SectionHeadingProps) {
  const titleColor = theme === 'dark' ? 'text-white' : 'text-ink'
  const labelColor = theme === 'dark' ? 'text-gray' : 'text-ink2'
  const ruleColor = theme === 'dark' ? 'bg-white/20' : 'bg-ink/20'
  const subColor = theme === 'dark' ? 'text-gray' : 'text-ink2'

  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="font-display text-lg leading-none text-blue">
          {index}
        </span>
        <span className={`h-px w-8 ${ruleColor}`} />
        <span className={`eyebrow ${labelColor}`}>{label}</span>
      </div>

      <h2
        className={`font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.03] ${titleColor}`}
      >
        {title}
      </h2>

      {subtitle && (
        <p className={`max-w-lg text-sm leading-relaxed ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
