import { useState } from 'react'
import {
  CheckCircle2,
  Loader2,
  FileText,
  Printer,
  Share2,
  Receipt,
} from 'lucide-react'
import {
  DialogRoot,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatCOP } from '@/constants'
import { useCartStore } from '@/store'
import type { TipoCliente, MetodoPago } from '@/types'

interface ConfirmacionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  tipoCliente: TipoCliente
  clienteInfo: { nombre?: string; identificacion?: string; nit?: string; dv?: string }
  metodoPago: MetodoPago
  montoEfectivo: number
  montoCredito: number
  propina: number
  onConfirmado: () => void
}

type Paso = 'resumen' | 'procesando' | 'exito'

export default function ConfirmacionModal({
  open,
  onOpenChange,
  tipoCliente,
  clienteInfo,
  metodoPago,
  montoEfectivo,
  montoCredito,
  propina,
  onConfirmado,
}: ConfirmacionModalProps) {
  const [paso, setPaso] = useState<Paso>('resumen')
  const [numeroDocumento, setNumeroDocumento] = useState('')
  const { items, getTotal, getIva, getSubtotal, clearCart } = useCartStore()

  const total = getTotal()
  const cambio = metodoPago === 'efectivo' ? Math.max(0, montoEfectivo - total - propina) : 0

  const tipoDocLabel =
    tipoCliente === 'empresa' ? 'Factura Electrónica (FE)' : 'Doc. Equivalente (DE)'
  const prefijo = tipoCliente === 'empresa' ? 'FE' : 'DE'

  const handleConfirmar = () => {
    setPaso('procesando')
    const numero = `${prefijo}-001-${String(Math.floor(Math.random() * 90000) + 10000).padStart(7, '0')}`
    setTimeout(() => {
      setNumeroDocumento(numero)
      setPaso('exito')
    }, 2200)
  }

  const handleNuevaVenta = () => {
    clearCart()
    setPaso('resumen')
    onOpenChange(false)
    onConfirmado()
  }

  const handleClose = (val: boolean) => {
    if (paso === 'procesando') return
    if (!val) {
      if (paso === 'exito') handleNuevaVenta()
      else setPaso('resumen')
    }
    onOpenChange(val)
  }

  return (
    <DialogRoot open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md" showClose={paso !== 'procesando'}>
        {paso === 'resumen' && (
          <>
            <DialogHeader>
              <DialogTitle>Confirmar venta</DialogTitle>
            </DialogHeader>

            {/* Items resumen */}
            <div className="space-y-1 max-h-40 overflow-y-auto mb-3">
              {items.map((item) => (
                <div key={item.producto.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.cantidad}× {item.producto.nombre}
                  </span>
                  <span className="font-medium">{formatCOP(item.subtotal)}</span>
                </div>
              ))}
            </div>

            <Separator />

            {/* Totales */}
            <div className="space-y-1.5 mt-3">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatCOP(getSubtotal())}</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>IVA</span>
                <span>{formatCOP(getIva())}</span>
              </div>
              {propina > 0 && (
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Propina</span>
                  <span>{formatCOP(propina)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base">
                <span>TOTAL A COBRAR</span>
                <span className="text-blue-600">{formatCOP(total + propina)}</span>
              </div>
              {cambio > 0 && (
                <div className="flex justify-between text-sm text-green-600 font-medium">
                  <span>Cambio</span>
                  <span>{formatCOP(cambio)}</span>
                </div>
              )}
            </div>

            <Separator className="my-3" />

            {/* Datos cliente & pago */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-muted rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Cliente</p>
                <p className="font-medium">
                  {tipoCliente === 'final'
                    ? 'Consumidor Final'
                    : clienteInfo.nombre || 'Sin nombre'}
                </p>
                {clienteInfo.identificacion && (
                  <p className="text-xs text-muted-foreground">CC {clienteInfo.identificacion}</p>
                )}
                {clienteInfo.nit && (
                  <p className="text-xs text-muted-foreground">
                    NIT {clienteInfo.nit}-{clienteInfo.dv}
                  </p>
                )}
              </div>
              <div className="bg-muted rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Pago</p>
                <p className="font-medium capitalize">{metodoPago}</p>
                {metodoPago === 'mixto' && (
                  <>
                    <p className="text-xs text-muted-foreground">
                      Efectivo: {formatCOP(montoEfectivo)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Crédito: {formatCOP(montoCredito)}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Tipo doc */}
            <div className="flex items-center gap-2 mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <Receipt className="size-4 text-blue-600 shrink-0" />
              <div>
                <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">
                  {tipoDocLabel}
                </p>
                <p className="text-xs text-blue-600/70 dark:text-blue-400/70">
                  Se transmitirá a la DIAN automáticamente
                </p>
              </div>
            </div>

            <div className="flex gap-2 mt-5">
              <Button variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={handleConfirmar}>
                Confirmar y emitir
              </Button>
            </div>
          </>
        )}

        {paso === 'procesando' && (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <div className="relative">
              <div className="size-16 rounded-full border-4 border-blue-100 dark:border-blue-900" />
              <Loader2 className="size-16 text-blue-600 animate-spin absolute inset-0" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground">Transmitiendo a la DIAN...</p>
              <p className="text-sm text-muted-foreground mt-1">Generando documento electrónico</p>
            </div>
            <div className="flex flex-col gap-1 w-full max-w-xs">
              {['Validando datos del emisor', 'Firmando documento XML', 'Enviando a DIAN'].map(
                (step, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Loader2 className="size-3 animate-spin shrink-0" />
                    {step}
                  </div>
                ),
              )}
            </div>
          </div>
        )}

        {paso === 'exito' && (
          <div className="flex flex-col items-center text-center gap-4">
            <div className="size-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle2 className="size-9 text-green-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">¡Documento registrado!</p>
              <p className="text-sm text-muted-foreground">Transmisión DIAN exitosa</p>
            </div>

            {/* Número documento */}
            <div className="w-full bg-slate-50 dark:bg-slate-900 rounded-xl p-4 border border-border">
              <div className="flex items-center gap-2 justify-center mb-3">
                <FileText className="size-4 text-blue-600" />
                <p className="text-xs text-muted-foreground font-medium">{tipoDocLabel}</p>
              </div>
              <p className="text-2xl font-bold text-blue-600 font-mono">{numeroDocumento}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date().toLocaleString('es-CO', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>

            <div className="w-full bg-green-50 dark:bg-green-900/20 rounded-lg p-3 border border-green-200 dark:border-green-800">
              <p className="text-sm font-bold text-green-700 dark:text-green-400">
                Total cobrado: {formatCOP(total + propina)}
              </p>
              {cambio > 0 && (
                <p className="text-sm text-green-600 dark:text-green-400">
                  Cambio entregado: {formatCOP(cambio)}
                </p>
              )}
            </div>

            {/* Acciones */}
            <div className="flex gap-2 w-full">
              <Button variant="outline" size="sm" className="flex-1 gap-1.5">
                <Printer className="size-3.5" />
                Imprimir
              </Button>
              <Button variant="outline" size="sm" className="flex-1 gap-1.5">
                <Share2 className="size-3.5" />
                Compartir
              </Button>
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={handleNuevaVenta}>
              Nueva venta
            </Button>
          </div>
        )}
      </DialogContent>
    </DialogRoot>
  )
}
