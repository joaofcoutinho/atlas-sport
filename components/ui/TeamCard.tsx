'use client'

import { useModal } from '@/hooks/useModal'
import type { Team } from '@/types'
import { TeamLogo } from './TeamLogo'

interface TeamCardProps {
  team: Team
}

/** Item minimalista do catálogo — clicável, abre o OrderModal com o time. */
export function TeamCard({ team }: TeamCardProps) {
  const { openModal } = useModal()

  return (
    <button
      type="button"
      onClick={() => openModal(team)}
      className="group flex flex-col items-center gap-3 rounded-xl border border-ink/10 px-3 py-5 text-center transition-colors duration-200 hover:border-ink/40"
      aria-label={`Pedir camisa ${team.name}`}
    >
      <span className="flex h-12 w-12 items-center justify-center">
        <TeamLogo logo={team.logo} name={team.name} size={48} />
      </span>
      <span className="text-[0.74rem] font-medium leading-tight text-ink2 transition-colors group-hover:text-ink">
        {team.name}
      </span>
    </button>
  )
}
