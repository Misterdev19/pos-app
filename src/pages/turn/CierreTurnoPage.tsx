import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  DollarSign,
  TrendingUp,
  RotateCcw,
  Coffee,
  Hash,
  AlertTriangle,
  Lock,
  ShieldAlert,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useAuthStore, useTurnoStore } from '@/store'
import { formatCOP, RESUMEN_TURNO_MOCK } from '@/constants'

export default function CierreTurnoPage() {
  const navigate = useNavigate()
  const { usuario, logout } = useAuthStore()
  const { turnoActivo, cerrarTurno } = useTurnoStore()
  const [montoContadoStr, setMontoContadoStr] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingForzado, setLoadingForzado] = useState(false)
  const [cerrado, setCerrado] = useState(false)

  const montoContado = parseInt(montoContadoStr.replace(/\D/g, ''), 10) || 0
  const { totalEfectivo, totalCredito, totalDevoluciones, totalPropinas, numeroTransacciones, transaccionesPendientes } = RESUMEN_TURNO_MOCK
  const totalEsperadoEfectivo = (turnoActivo?.montoInicial ?? 0) + totalEfectivo - totalDevoluciones
  const diferencia = montoContado - totalEsperadoEfectivo
  const isSupervisor = usuario?.rol === 'supervisor' || usuario?.rol === 'admin'

  const metricCards = [
    { label: 'Ventas efectivo', value: totalEfectivo, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
    { label: 'Ventas crédito', value: totalCredito, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Devoluciones', value: totalDevoluciones, icon: RotateCcw, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
    { label: 'Propinas', value: totalPropinas, icon: Coffee, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  ]

  const handleCierre = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setCerrado(true)
    setLoading(false)
  }

  const handleForzado = async () => {
    setLoadingForzado(true)
    await new Promise((r) => setTimeout(r, 800))
    cerrarTurno()
    logout()
    navigate('/login')
  }

  if (cerrado) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 max-w-sm w-full text-center">
          <div className="size-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="size-9 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Turno cerrado</h2>
          <p className="text-slate-400 text-sm mb-6">El turno ha sido cerrado correctamente. El reporte fue generado.</p>
          <Button
            className="w-full bg-blue-600 hover:bg-blue-700"
            onClick={() => { cerrarTurno(); logout(); navigate('/login') }}
          >
            Volver al inicio
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4 flex items-start justify-center">
      <div className="w-full max-w-2xl py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="size-10 rounded-xl bg-red-600 flex items-center justify-center">
            <Lock className="size-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Cierre de turno</h1>
            <p className="text-slate-400 text-sm">
              {turnoActivo?.terminalNombre} · {turnoActivo?.usuarioNombre}
            </p>
          </div>
          <div className="ml-auto">
            <Badge variant="warning" className="gap-1">
              <Hash className="size-3" />
              {numeroTransacciones} transacciones
            </Badge>
          </div>
        </div>

        {/* Alerta pendientes */}
        {transaccionesPendientes > 0 && (
          <div className="flex items-start gap-3 bg-amber-900/30 border border-amber-700/50 rounded-xl p-4 mb-5">
            <AlertTriangle className="size-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-amber-300 font-semibold text-sm">
                {transaccionesPendientes} transacción pendiente de transmisión DIAN
              </p>
              <p className="text-amber-400/70 text-xs mt-0.5">
                Se reintentará automáticamente. Puede cerrar el turno de todas formas.
              </p>
            </div>
          </div>
        )}

        {/* Métricas */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {metricCards.map(({ label, value, icon: Icon, color, bg }) => (
            <Card key={label} className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <div className={`inline-flex size-8 rounded-lg items-center justify-center mb-2 ${bg}`}>
                  <Icon className={`size-4 ${color}`} />
                </div>
                <p className="text-xs text-slate-400 mb-0.5">{label}</p>
                <p className={`text-lg font-bold ${color}`}>{formatCOP(value)}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Resumen caja */}
        <Card className="bg-slate-800 border-slate-700 mb-5">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm">Resumen de caja</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Monto inicial</span>
              <span className="text-slate-200">{formatCOP(turnoActivo?.montoInicial ?? 0)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">+ Ventas efectivo</span>
              <span className="text-green-400">+{formatCOP(totalEfectivo)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">- Devoluciones</span>
              <span className="text-red-400">-{formatCOP(totalDevoluciones)}</span>
            </div>
            <Separator className="bg-slate-600" />
            <div className="flex justify-between text-sm font-bold">
              <span className="text-slate-200">Esperado en caja</span>
              <span className="text-white">{formatCOP(totalEsperadoEfectivo)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Arqueo */}
        <Card className="bg-slate-800 border-slate-700 mb-5">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm">Arqueo de caja</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Monto contado en caja</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                <Input
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  value={montoContadoStr ? parseInt(montoContadoStr, 10).toLocaleString('es-CO') : ''}
                  onChange={(e) => setMontoContadoStr(e.target.value.replace(/\D/g, ''))}
                  className="pl-7 text-right font-semibold bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-600 focus-visible:border-blue-500"
                />
              </div>
            </div>

            {montoContado > 0 && (
              <div
                className={`flex justify-between items-center rounded-lg p-3 border ${
                  diferencia === 0
                    ? 'bg-green-900/20 border-green-700/50'
                    : diferencia > 0
                    ? 'bg-blue-900/20 border-blue-700/50'
                    : 'bg-red-900/20 border-red-700/50'
                }`}
              >
                <span className="text-sm text-slate-300">Diferencia</span>
                <span
                  className={`font-bold text-sm ${
                    diferencia === 0 ? 'text-green-400' : diferencia > 0 ? 'text-blue-400' : 'text-red-400'
                  }`}
                >
                  {diferencia === 0 ? '✓ Cuadra' : diferencia > 0 ? `+${formatCOP(diferencia)}` : formatCOP(diferencia)}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Acciones */}
        <div className="flex gap-3">
          {isSupervisor && (
            <Button
              variant="outline"
              className="flex-1 gap-2 border-slate-600 text-slate-300 hover:bg-red-900/20 hover:border-red-700 hover:text-red-400"
              onClick={handleForzado}
              disabled={loadingForzado || loading}
            >
              {loadingForzado ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <ShieldAlert className="size-4" />
              )}
              Cierre forzado
            </Button>
          )}
          <Button
            className="flex-2 flex-1 bg-red-600 hover:bg-red-700 gap-2"
            onClick={handleCierre}
            disabled={loading || loadingForzado}
          >
            {loading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Lock className="size-4" />
            )}
            Cerrar turno
          </Button>
        </div>

        <p className="text-center text-slate-500 text-xs mt-4">
          Turno abierto el {turnoActivo?.fechaApertura.toLocaleString('es-CO')}
        </p>
      </div>
    </div>
  )
}
