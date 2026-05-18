import { Navigate, Outlet } from 'react-router-dom'
import { useTurnoStore } from '@/store'

export default function TurnoRequerido() {
  const { turnoActivo } = useTurnoStore()
  return turnoActivo ? <Outlet /> : <Navigate to="/turno/apertura" replace />
}
