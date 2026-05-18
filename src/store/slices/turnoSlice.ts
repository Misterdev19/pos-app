import { create } from 'zustand'
import type { Turno } from '@/types'

interface TurnoState {
  turnoActivo: Turno | null
  abrirTurno: (turno: Turno) => void
  cerrarTurno: () => void
}

export const useTurnoStore = create<TurnoState>((set) => ({
  turnoActivo: null,
  abrirTurno: (turno) => set({ turnoActivo: turno }),
  cerrarTurno: () => set({ turnoActivo: null }),
}))
