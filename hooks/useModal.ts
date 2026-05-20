'use client'

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ModalState, ShirtType, Team } from '@/types'

interface ModalContextValue {
  modalState: ModalState
  /** Abre o modal já com um time selecionado. */
  openModal: (team: Team, presetType?: ShirtType | null) => void
  /** Abre o modal sem time — exibe o seletor de times. */
  openPicker: (presetType?: ShirtType | null) => void
  closeModal: () => void
  /** Define o time (usado pelo seletor interno do modal). */
  selectTeam: (team: Team) => void
  /** Volta para o seletor de times. */
  clearTeam: () => void
  selectType: (type: ShirtType) => void
  selectSize: (size: string) => void
}

const INITIAL_STATE: ModalState = {
  isOpen: false,
  team: null,
  selectedType: null,
  selectedSize: null,
}

const ModalContext = createContext<ModalContextValue | null>(null)

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modalState, setModalState] = useState<ModalState>(INITIAL_STATE)

  const openModal = useCallback(
    (team: Team, presetType: ShirtType | null = null) => {
      setModalState({
        isOpen: true,
        team,
        selectedType: presetType,
        selectedSize: null,
      })
    },
    [],
  )

  const openPicker = useCallback((presetType: ShirtType | null = null) => {
    setModalState({
      isOpen: true,
      team: null,
      selectedType: presetType,
      selectedSize: null,
    })
  }, [])

  const closeModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }))
  }, [])

  const selectTeam = useCallback((team: Team) => {
    setModalState((prev) => ({ ...prev, team, selectedSize: null }))
  }, [])

  const clearTeam = useCallback(() => {
    setModalState((prev) => ({ ...prev, team: null, selectedSize: null }))
  }, [])

  const selectType = useCallback((type: ShirtType) => {
    setModalState((prev) => ({ ...prev, selectedType: type }))
  }, [])

  const selectSize = useCallback((size: string) => {
    setModalState((prev) => ({ ...prev, selectedSize: size }))
  }, [])

  const value = useMemo<ModalContextValue>(
    () => ({
      modalState,
      openModal,
      openPicker,
      closeModal,
      selectTeam,
      clearTeam,
      selectType,
      selectSize,
    }),
    [
      modalState,
      openModal,
      openPicker,
      closeModal,
      selectTeam,
      clearTeam,
      selectType,
      selectSize,
    ],
  )

  return createElement(ModalContext.Provider, { value }, children)
}

export function useModal(): ModalContextValue {
  const ctx = useContext(ModalContext)
  if (!ctx) {
    throw new Error('useModal deve ser usado dentro de <ModalProvider>')
  }
  return ctx
}
