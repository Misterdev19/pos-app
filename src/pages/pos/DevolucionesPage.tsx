import { useState } from 'react'
import { Search, ChevronRight, RotateCcw, FileX, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  DialogRoot,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { VENTAS_MOCK, formatCOP } from '@/constants'
import type { Venta } from '@/types'

type EstadoNota = 'idle' | 'confirmando' | 'procesando' | 'registrada'

export default function DevolucionesPage() {
  const [busqueda, setBusqueda] = useState('')
  const [ventaSeleccionada, setVentaSeleccionada] = useState<Venta | null>(null)
  const [estadoNota, setEstadoNota] = useState<EstadoNota>('idle')
  const [numeroNC, setNumeroNC] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)

  const ventasCompletadas = VENTAS_MOCK.filter((v) => v.estado === 'completada')

  const ventasFiltradas = ventasCompletadas.filter((v) => {
    if (!busqueda) return true
    const q = busqueda.toLowerCase()
    return (
      v.numeroDocumento?.toLowerCase().includes(q) ||
      v.numero.toLowerCase().includes(q) ||
      (v.cliente.nombre?.toLowerCase().includes(q) ?? false) ||
      (v.cliente.identificacion?.includes(q) ?? false) ||
      (v.cliente.nit?.includes(q) ?? false)
    )
  })

  const handleSeleccionar = (venta: Venta) => {
    setVentaSeleccionada(venta)
    setEstadoNota('idle')
  }

  const handleGenerarNota = () => {
    setEstadoNota('confirmando')
    setDialogOpen(true)
  }

  const handleConfirmarNota = async () => {
    setEstadoNota('procesando')
    await new Promise((r) => setTimeout(r, 2000))
    const nc = `NC-001-${String(Math.floor(Math.random() * 90000) + 10000).padStart(7, '0')}`
    setNumeroNC(nc)
    setEstadoNota('registrada')
  }

  const handleCerrarDialog = () => {
    if (estadoNota === 'procesando') return
    if (estadoNota === 'registrada') {
      setVentaSeleccionada(null)
      setEstadoNota('idle')
    }
    setDialogOpen(false)
  }

  const estadoBadge = (estado: Venta['estado']) => {
    if (estado === 'completada') return <Badge variant="success">Completada</Badge>
    if (estado === 'pendiente_transmision') return <Badge variant="warning">Pendiente</Badge>
    return <Badge variant="destructive">Anulada</Badge>
  }

  return (
    <div className="flex h-full bg-slate-100 dark:bg-slate-950">
      {/* Lista de transacciones */}
      <div className="w-1/2 border-r border-border bg-white dark:bg-slate-900 flex flex-col">
        <div className="p-4 border-b border-border">
          <h2 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <RotateCcw className="size-4 text-muted-foreground" />
            Devoluciones
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por N° documento, cliente, NIT..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="pl-9 h-9 text-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {ventasFiltradas.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
              <Search className="size-8 opacity-20 mb-2" />
              <p className="text-sm">No se encontraron transacciones</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {ventasFiltradas.map((venta) => (
                <button
                  key={venta.id}
                  onClick={() => handleSeleccionar(venta)}
                  className={`w-full text-left p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${
                    ventaSeleccionada?.id === venta.id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-2 border-blue-600' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">
                          {venta.numeroDocumento ?? venta.numero}
                        </span>
                        {estadoBadge(venta.estado)}
                      </div>
                      <p className="text-sm font-medium text-foreground truncate">
                        {venta.cliente.tipo === 'final'
                          ? 'Consumidor Final'
                          : venta.cliente.nombre}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {venta.items.length} artículo{venta.items.length !== 1 ? 's' : ''} ·{' '}
                        {venta.fechaCreacion.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold">{formatCOP(venta.total)}</p>
                      <ChevronRight className="size-4 text-muted-foreground ml-auto mt-1" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detalle */}
      <div className="w-1/2 bg-slate-50 dark:bg-slate-900 flex flex-col">
        {!ventaSeleccionada ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3">
            <FileX className="size-12 opacity-20" />
            <div className="text-center">
              <p className="text-sm font-medium">Seleccione una transacción</p>
              <p className="text-xs">Busque y seleccione la venta para devolver</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full p-4 gap-4">
            {/* Header detalle */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base font-bold text-blue-600 font-mono">
                  {ventaSeleccionada.numeroDocumento}
                </span>
                {estadoBadge(ventaSeleccionada.estado)}
              </div>
              <p className="text-xs text-muted-foreground">
                {ventaSeleccionada.fechaCreacion.toLocaleString('es-CO')} ·{' '}
                <span className="capitalize">{ventaSeleccionada.metodoPago}</span>
              </p>
            </div>

            {/* Cliente */}
            <Card>
              <CardContent className="p-3">
                <p className="text-xs text-muted-foreground mb-1">Cliente</p>
                <p className="text-sm font-semibold">
                  {ventaSeleccionada.cliente.tipo === 'final'
                    ? 'Consumidor Final'
                    : ventaSeleccionada.cliente.nombre}
                </p>
                {ventaSeleccionada.cliente.identificacion && (
                  <p className="text-xs text-muted-foreground">CC {ventaSeleccionada.cliente.identificacion}</p>
                )}
                {ventaSeleccionada.cliente.nit && (
                  <p className="text-xs text-muted-foreground">
                    NIT {ventaSeleccionada.cliente.nit}-{ventaSeleccionada.cliente.dv}
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Items */}
            <Card className="flex-1 overflow-hidden">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Producto</TableHead>
                      <TableHead className="text-center">Cant.</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ventaSeleccionada.items.map((item, i) => (
                      <TableRow key={i}>
                        <TableCell className="text-sm">{item.producto.nombre}</TableCell>
                        <TableCell className="text-center text-sm">{item.cantidad}</TableCell>
                        <TableCell className="text-right text-sm font-medium">{formatCOP(item.subtotal)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Totales */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatCOP(ventaSeleccionada.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>IVA</span>
                <span>{formatCOP(ventaSeleccionada.iva)}</span>
              </div>
              {ventaSeleccionada.propina > 0 && (
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Propina</span>
                  <span>{formatCOP(ventaSeleccionada.propina)}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>{formatCOP(ventaSeleccionada.total)}</span>
              </div>
            </div>

            {/* Botón */}
            <Button
              className="w-full gap-2 bg-red-600 hover:bg-red-700"
              onClick={handleGenerarNota}
            >
              <RotateCcw className="size-4" />
              Generar Nota Crédito
            </Button>
          </div>
        )}
      </div>

      {/* Dialog nota crédito */}
      <DialogRoot open={dialogOpen} onOpenChange={handleCerrarDialog}>
        <DialogContent className="max-w-sm" showClose={estadoNota !== 'procesando'}>
          {estadoNota === 'confirmando' && (
            <>
              <DialogHeader>
                <DialogTitle>Confirmar devolución</DialogTitle>
              </DialogHeader>
              <div className="flex items-start gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mb-4">
                <AlertTriangle className="size-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                    Esta acción generará una Nota Crédito Electrónica
                  </p>
                  <p className="text-xs text-amber-700/70 dark:text-amber-400/70 mt-1">
                    Documento: {ventaSeleccionada?.numeroDocumento} · Total: {formatCOP(ventaSeleccionada?.total ?? 0)}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1 bg-red-600 hover:bg-red-700" onClick={handleConfirmarNota}>
                  Confirmar devolución
                </Button>
              </div>
            </>
          )}

          {estadoNota === 'procesando' && (
            <div className="flex flex-col items-center justify-center py-10 gap-4">
              <Loader2 className="size-12 text-blue-600 animate-spin" />
              <div className="text-center">
                <p className="font-semibold">Procesando nota crédito...</p>
                <p className="text-sm text-muted-foreground mt-1">Transmitiendo a la DIAN</p>
              </div>
            </div>
          )}

          {estadoNota === 'registrada' && (
            <div className="flex flex-col items-center text-center gap-4">
              <div className="size-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <CheckCircle2 className="size-8 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-lg">Nota crédito registrada</p>
                <p className="text-sm text-muted-foreground">Transmisión DIAN exitosa</p>
              </div>
              <div className="w-full bg-slate-50 dark:bg-slate-900 rounded-xl p-4 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Número de nota crédito</p>
                <p className="text-xl font-bold text-blue-600 font-mono">{numeroNC}</p>
              </div>
              <Button className="w-full" onClick={handleCerrarDialog}>
                Aceptar
              </Button>
            </div>
          )}
        </DialogContent>
      </DialogRoot>
    </div>
  )
}
