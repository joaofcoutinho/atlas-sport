'use client'

import { useState } from 'react'
import { SIZE_TABLES } from '@/data/pricing'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function SizeGuideSection() {
  const [activeId, setActiveId] = useState(SIZE_TABLES[0].id)
  const active = SIZE_TABLES.find((t) => t.id === activeId) ?? SIZE_TABLES[0]

  return (
    <section id="medidas" className="section-pad bg-bg">
      <div className="container-x flex flex-col gap-12">
        <SectionHeading
          index="04"
          label="Guia de medidas"
          title="Encontre o seu tamanho"
          subtitle="Medidas em centímetros. Em dúvida entre dois tamanhos, escolha o maior para um caimento mais confortável."
          theme="dark"
        />

        {/* Abas */}
        <div className="flex flex-wrap gap-x-7 gap-y-2 border-b border-white/10">
          {SIZE_TABLES.map((table) => (
            <button
              key={table.id}
              type="button"
              onClick={() => setActiveId(table.id)}
              className={`-mb-px border-b-2 pb-3 text-sm font-medium transition-colors ${
                activeId === table.id
                  ? 'border-blue text-white'
                  : 'border-transparent text-gray hover:text-white'
              }`}
            >
              {table.label}
            </button>
          ))}
        </div>

        {/* Tabela */}
        <div className="overflow-x-auto rounded-xl border border-white/12 px-4">
          <table className="w-full min-w-[460px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/15">
                {active.columns.map((col) => (
                  <th
                    key={col}
                    className="px-3 py-3 text-left text-[0.7rem] font-semibold uppercase tracking-wider text-gray"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {active.rows.map((row, i) => (
                <tr key={row.TAM ?? i} className="border-b border-white/8">
                  {active.columns.map((col, ci) => (
                    <td
                      key={col}
                      className={`px-3 py-3.5 ${
                        ci === 0
                          ? 'font-display text-lg text-white'
                          : 'text-gray'
                      }`}
                    >
                      {row[col] ?? '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-gray">
          Tabela referente ao modelo{' '}
          <span className="text-white">{active.label}</span>. Pequenas
          variações podem ocorrer entre fornecedores.
        </p>
      </div>
    </section>
  )
}
