import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DollarSign, User, Monitor, Calendar, Clock, Unlock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuthStore, useTurnoStore } from '@/store'
import { formatCOP } from '@/constants'
import type { Turno } from '@/types'

export default function AperturaTurnoPage() {
  const navigate = useNavigate()
  const { usuario, terminalActiva, terminalId } = useAuthStore()
  const { abrirTurno } = useTurnoStore()
  const [montoStr, setMontoStr] = useState('')
  const [loading, setLoading] = useState(false)
  const ahora = new Date()

  const monto = parseInt(montoStr.replace(/\D/g, ''), 10) || 0

  const handleMontoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '')
    setMontoStr(raw)
  }

  const handleAbrir = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))

    const turno: Turno = {
      id: `TRN-${Date.now()}`,
      terminalId,
      terminalNombre: terminalActiva,
      usuarioId: usuario?.id ?? '1',
      usuarioNombre: `${usuario?.nombre} ${usuario?.apellido}`,
      montoInicial: monto,
      fechaApertura: new Date(),
      estado: 'abierto',
    }

    abrirTurno(turno)
    navigate('/pos/venta')
  }

  const infoCells = [
    {
      icon: Monitor,
      label: 'Terminal',
      value: terminalActiva,
      color: 'text-blue-600',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon: User,
      label: 'Cajero',
      value: `${usuario?.nombre} ${usuario?.apellido}`,
      color: 'text-purple-600',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      icon: Calendar,
      label: 'Fecha',
      value: ahora.toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      color: 'text-green-600',
      bg: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      icon: Clock,
      label: 'Hora apertura',
      value: ahora.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
      color: 'text-amber-600',
      bg: 'bg-amber-50 dark:bg-amber-900/20',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex size-14 rounded-2xl bg-green-600 items-center justify-center mb-4 shadow-lg">
            <Unlock className="size-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Apertura de turno</h1>
          <p className="text-slate-400 text-sm mt-1">Configure el monto inicial de caja para iniciar</p>
        </div>

        <div className="bg-slate-800/80 backdrop-blur border border-slate-700/50 rounded-2xl shadow-2xl p-7">
          {/* Info del turno */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {infoCells.map(({ icon: Icon, label, value, color, bg }) => (
              <div key={label} className={`rounded-xl p-3 ${bg} border border-transparent`}>
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon className={`size-3.5 ${color}`} />
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{label}</p>
                </div>
                <p className="text-sm font-semibold text-slate-200 leading-snug">{value}</p>
              </div>
            ))}
          </div>

          {/* Formulario */}
          <form onSubmit={handleAbrir} className="space-y-5">
            <div className="space-y-2">
              <Label className="text-slate-300 flex items-center gap-1.5 text-sm">
                <DollarSign className="size-4 text-green-400" />
                Monto inicial en caja (COP)
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">
                  $
                </span>
                <Input
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  value={montoStr ? parseInt(montoStr, 10).toLocaleString('es-CO') : ''}
                  onChange={handleMontoChange}
                  className="pl-7 text-right text-lg font-semibold h-12 bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-600 focus-visible:border-green-500 focus-visible:ring-green-500/30"
                />
              </div>
              {monto > 0 && (
                <p className="text-xs text-green-400 text-right font-medium">
                  {formatCOP(monto)}
                </p>
              )}
              <p className="text-xs text-slate-500">
                Ingrese el dinero físico disponible al inicio del turno
              </p>
            </div>

            {/* Montos sugeridos */}
            <div>
              <p className="text-xs text-slate-500 mb-2">Montos frecuentes:</p>
              <div className="grid grid-cols-4 gap-2">
                {[100000, 200000, 500000, 1000000].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setMontoStr(String(v))}
                    className={`py-1.5 rounded-lg border text-xs font-medium transition-all ${
                      monto === v
                        ? 'bg-green-600 border-green-500 text-white'
                        : 'bg-slate-900/50 border-slate-600 text-slate-400 hover:border-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {formatCOP(v)}
                  </button>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold text-base gap-2 mt-2"
            >
              {loading ? (
                <>
                  <svg className="size-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Abriendo turno...
                </>
              ) : (
                <>
                  <Unlock className="size-5" />
                  Abrir turno
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
