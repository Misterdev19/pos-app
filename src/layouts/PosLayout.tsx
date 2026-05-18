import { useState, useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingCart, RotateCcw, LogOut, Wifi, WifiOff, Clock, ChevronRight } from 'lucide-react'
import { useAuthStore, useTurnoStore } from '@/store'
import { SEDE_MOCK, RESUMEN_TURNO_MOCK } from '@/constants'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function PosLayout() {
  const { usuario, terminalActiva, logout } = useAuthStore()
  const { cerrarTurno } = useTurnoStore()
  const navigate = useNavigate()
  const [horaActual, setHoraActual] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setHoraActual(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const handleCerrarTurno = () => {
    navigate('/turno/cierre')
  }

  const handleLogout = () => {
    cerrarTurno()
    logout()
    navigate('/login')
  }

  const navItems = [
    { to: '/pos/venta', label: 'Venta', icon: ShoppingCart },
    { to: '/pos/devoluciones', label: 'Devoluciones', icon: RotateCcw },
  ]

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col">
      {/* Header */}
      <header className="h-14 bg-slate-900 border-b border-slate-700 flex items-center px-4 gap-4 shrink-0 shadow-md z-30">
        {/* Brand */}
        <div className="flex items-center gap-2 mr-2">
          <div className="size-7 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
            <svg className="size-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
            </svg>
          </div>
          <span className="text-white font-semibold text-sm hidden sm:block truncate max-w-[140px]">
            {SEDE_MOCK.nombre}
          </span>
        </div>

        <div className="h-6 w-px bg-slate-600" />

        {/* Terminal & Usuario */}
        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-300 font-medium">{terminalActiva}</span>
          <ChevronRight className="size-3 text-slate-500" />
          <span className="text-slate-400">{usuario?.nombre} {usuario?.apellido}</span>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Transmisión pendiente */}
        {RESUMEN_TURNO_MOCK.transaccionesPendientes > 0 && (
          <div className="flex items-center gap-1.5">
            <WifiOff className="size-3.5 text-amber-400" />
            <Badge variant="warning" className="text-xs">
              {RESUMEN_TURNO_MOCK.transaccionesPendientes} pendiente
            </Badge>
          </div>
        )}

        {/* Conexión OK */}
        <div className="flex items-center gap-1 text-xs text-green-400">
          <Wifi className="size-3.5" />
          <span className="hidden sm:block">DIAN</span>
        </div>

        {/* Hora */}
        <div className="flex items-center gap-1.5 text-slate-300 text-sm font-mono">
          <Clock className="size-3.5 text-slate-400" />
          {horaActual.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>

        <div className="h-6 w-px bg-slate-600" />

        {/* Acciones */}
        <Button
          size="sm"
          variant="ghost"
          onClick={handleCerrarTurno}
          className="text-slate-300 hover:text-white hover:bg-slate-700 text-xs gap-1.5"
        >
          <LogOut className="size-3.5" />
          Cerrar turno
        </Button>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar nav */}
        <aside className="w-14 bg-slate-900 border-r border-slate-700 flex flex-col items-center py-3 gap-1 shrink-0">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 w-full px-1 py-2.5 rounded-lg mx-1 transition-colors text-xs font-medium ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`
              }
            >
              <Icon className="size-5" />
              <span className="text-[10px] leading-tight text-center">{label}</span>
            </NavLink>
          ))}

          <div className="flex-1" />

          {/* Logout icon at bottom */}
          <button
            onClick={handleLogout}
            className="flex flex-col items-center gap-1 w-full px-1 py-2.5 rounded-lg mx-1 transition-colors text-xs text-slate-500 hover:bg-slate-800 hover:text-red-400"
          >
            <LogOut className="size-5" />
            <span className="text-[10px]">Salir</span>
          </button>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
