'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import type { CategoryId, Team } from '@/types'

/** Remove acentos para uma busca tolerante (ex: "sao paulo" acha "São Paulo"). */
function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim()
}

interface UseSearchResult {
  query: string
  setQuery: (value: string) => void
  category: CategoryId
  setCategory: (id: CategoryId) => void
  /** Resultados filtrados pela categoria ativa + busca. */
  results: Team[]
  /** Total de resultados em TODAS as categorias para a busca atual. */
  globalCount: number
  isSearching: boolean
}

export function useSearch(
  teams: Team[],
  initialCategory: CategoryId,
): UseSearchResult {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId>(initialCategory)
  const deferredQuery = useDeferredValue(query)
  const normalizedQuery = normalize(deferredQuery)
  const isSearching = normalizedQuery.length > 0

  const results = useMemo(() => {
    // Com busca ativa: filtra em TODAS as categorias simultaneamente.
    if (isSearching) {
      return teams.filter((team) =>
        normalize(team.name).includes(normalizedQuery),
      )
    }
    // Sem busca: mostra apenas a categoria selecionada.
    return teams.filter((team) => team.category === category)
  }, [teams, category, normalizedQuery, isSearching])

  const globalCount = useMemo(() => {
    if (!isSearching) return 0
    return teams.filter((team) =>
      normalize(team.name).includes(normalizedQuery),
    ).length
  }, [teams, normalizedQuery, isSearching])

  return {
    query,
    setQuery,
    category,
    setCategory,
    results,
    globalCount,
    isSearching,
  }
}
