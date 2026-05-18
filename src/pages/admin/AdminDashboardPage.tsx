import { TrendingUp, ShoppingCart, Clock, RotateCcw, ArrowUpRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { VENTAS_MOCK, RESUMEN_TURNO_MOCK, formatCOP, SEDE_MOCK } from '@/constants'

const metricas = [
  {
    label: 'Ventas del día',
    value: formatCOP(RESUMEN_TURNO_MOCK.totalEfectivo + RESUMEN_TURNO_MOCK.totalCredito),
    icon: TrendingUp,
    color: 'text-green-600',
    bg: 'bg-green-50 dark:bg-green-900/20',
    cambio: '+12.5%',
    up: true,
  },
  {
    label: 'Transacciones',
    value: String(RESUMEN_TURNO_MOCK.numeroTransacciones),
    icon: ShoppingCart,
    color: 'text-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    cambio: '+3 hoy',
    up: true,
  },
  {
    label: 'Pendientes DIAN',
    value: String(RESUMEN_TURNO_MOCK.transaccionesPendientes),
    icon: Clock,
    color: 'text-amber-600',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    cambio: 'Sin transmitir',
    up: false,
  },
  {
    label: 'Devoluciones',
    value: formatCOP(RESUMEN_TURNO_MOCK.totalDevoluciones),
    icon: RotateCcw,
    color: 'text-red-500',
    bg: 'bg-red-50 dark:bg-red-900/20',
    cambio: '1 nota crédito',
    up: false,
  },
]

const barData = [
  { dia: 'Lun', valor: 87500, alto: false },
  { dia: 'Mar', valor: 124000, alto: false },
  { dia: 'Mié', valor: 95300, alto: false },
  { dia: 'Jue', valor: 143200, alto: true },
  { dia: 'Vie', valor: 167800, alto: true },
  { dia: 'Sáb', valor: 198500, alto: true },
  { dia: 'Hoy', valor: RESUMEN_TURNO_MOCK.totalEfectivo + RESUMEN_TURNO_MOCK.totalCredito, alto: false },
]

const maxVal = Math.max(...barData.map((d) => d.valor))

export default function AdminDashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          {SEDE_MOCK.nombre} ·{' '}
          {new Date().toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metricas.map(({ label, value, icon: Icon, color, bg, cambio, up }) => (
          <Card key={label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className={`size-10 rounded-xl flex items-center justify-center ${bg}`}>
                  <Icon className={`size-5 ${color}`} />
                </div>
                <div className={`flex items-center gap-0.5 text-xs font-medium ${up ? 'text-green-600' : 'text-muted-foreground'}`}>
                  {up && <ArrowUpRight className="size-3" />}
                  {cambio}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{value}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Gráfico de ventas */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">Ventas últimos 7 días</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-36">
              {barData.map(({ dia, valor, alto }) => {
                const pct = (valor / maxVal) * 100
                return (
                  <div key={dia} className="flex-1 flex flex-col items-center gap-1">
                    <p className="text-[10px] text-muted-foreground font-medium">
                      {formatCOP(valor).replace('COP', '').trim()}
                    </p>
                    <div className="w-full flex items-end justify-center" style={{ height: '80px' }}>
                      <div
                        className={`w-full rounded-t-md transition-all ${
                          dia === 'Hoy'
                            ? 'bg-blue-600'
                            : alto
                            ? 'bg-slate-400 dark:bg-slate-500'
                            : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground">{dia}</p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Propinas */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Resumen del día</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: 'Ventas efectivo', val: RESUMEN_TURNO_MOCK.totalEfectivo, color: 'bg-green-500' },
              { label: 'Ventas crédito', val: RESUMEN_TURNO_MOCK.totalCredito, color: 'bg-blue-500' },
              { label: 'Propinas', val: RESUMEN_TURNO_MOCK.totalPropinas, color: 'bg-amber-500' },
              { label: 'Devoluciones', val: RESUMEN_TURNO_MOCK.totalDevoluciones, color: 'bg-red-500' },
            ].map(({ label, val, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div className={`size-2.5 rounded-full shrink-0 ${color}`} />
                <span className="text-sm text-muted-foreground flex-1">{label}</span>
                <span className="text-sm font-semibold">{formatCOP(val)}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Últimas transacciones */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Últimas transacciones del día</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Documento</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Pago</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-center">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {VENTAS_MOCK.map((v) => (
                <TableRow key={v.id}>
                  <TableCell className="font-mono text-xs text-blue-600 dark:text-blue-400">
                    {v.numeroDocumento ?? v.numero}
                  </TableCell>
                  <TableCell className="text-sm">
                    {v.cliente.tipo === 'final' ? 'Consumidor Final' : v.cliente.nombre}
                  </TableCell>
                  <TableCell>
                    <Badge variant="blue" className="text-xs">{v.tipoDocumento}</Badge>
                  </TableCell>
                  <TableCell className="text-sm capitalize">{v.metodoPago}</TableCell>
                  <TableCell className="text-right text-sm font-semibold">{formatCOP(v.total)}</TableCell>
                  <TableCell className="text-center">
                    {v.estado === 'completada' ? (
                      <Badge variant="success">Transmitida</Badge>
                    ) : (
                      <Badge variant="warning">Pendiente</Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
