import { create } from 'zustand'
import type { Usuario } from '@/types'

interface AuthState {
  usuario: Usuario | null
  terminalActiva: string
  terminalId: string
  isAuthenticated: boolean
  login: (usuario: Usuario, terminal: string, terminalId: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  usuario: null,
  terminalActiva: '',
  terminalId: '',
  isAuthenticated: false,
  login: (usuario, terminal, terminalId) =>
    set({ usuario, terminalActiva: terminal, terminalId, isAuthenticated: true }),
  logout: () =>
    set({ usuario: null, terminalActiva: '', terminalId: '', isAuthenticated: false }),
}))
