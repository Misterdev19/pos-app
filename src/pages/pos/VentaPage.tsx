import { useState } from 'react'
import {
  CreditCard,
  Banknote,
  Shuffle,
  User,
  Building2,
  UserCircle,
  Receipt,
  ShoppingCart,
  Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import ProductGrid from '@/components/pos/ProductGrid'
import CartPanel from '@/components/pos/CartPanel'
import ConfirmacionModal from '@/components/pos/ConfirmacionModal'
import { useCartStore } from '@/store'
import { formatCOP } from '@/constants'
import type { TipoCliente, MetodoPago } from '@/types'

export default function VentaPage() {
  const { items, getTotal, clearCart, propina, setPropina } = useCartStore()

  // Cliente
  const [tipoCliente, setTipoCliente] = useState<TipoCliente>('final')
  const [clienteNombre, setClienteNombre] = useState('')
  const [clienteCedula, setClienteCedula] = useState('')
  const [clienteNit, setClienteNit] = useState('')
  const [clienteDv, setClienteDv] = useState('')

  // Pago
  const [metodoPago, setMetodoPago] = useState<MetodoPago>('efectivo')
  const [montoEfectivo, setMontoEfectivo] = useState(0)
  const [montoCredito, setMontoCredito] = useState(0)

  // Propina input
  const [propinaStr, setPropinaStr] = useState('')

  // Modal
  const [modalOpen, setModalOpen] = useState(false)

  const total = getTotal()

  const handlePropinaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '')
    setPropinaStr(raw)
    setPropina(parseInt(raw, 10) || 0)
  }

  const clienteInfo = {
    nombre: clienteNombre || undefined,
    identificacion: clienteCedula || undefined,
    nit: clienteNit || undefined,
    dv: clienteDv || undefined,
  }

  const tipoClienteOptions: { value: TipoCliente; label: string; icon: typeof User }[] = [
    { value: 'final', label: 'Consumidor final', icon: UserCircle },
    { value: 'natural', label: 'Persona natural', icon: User },
    { value: 'empresa', label: 'Empresa', icon: Building2 },
  ]

  const metodoPagoOptions: { value: MetodoPago; label: string; icon: typeof CreditCard }[] = [
    { value: 'efectivo', label: 'Efectivo', icon: Banknote },
    { value: 'credito', label: 'Crédito / Débito', icon: CreditCard },
    { value: 'mixto', label: 'Mixto', icon: Shuffle },
  ]

  return (
    <div className="flex h-full bg-slate-100 dark:bg-slate-950">
      {/* PANEL IZQUIERDO */}
      <div className="flex flex-col w-[60%] border-r border-border overflow-hidden">
        {/* Productos — parte superior */}
        <div className="flex-1 overflow-hidden bg-white dark:bg-slate-900 min-h-0">
          <div className="flex items-center justify-between px-3 pt-3 pb-1">
            <h2 className="text-sm font-semibold text-foreground">Catálogo</h2>
            <span className="text-xs text-muted-foreground">{items.length > 0 ? `${items.reduce((a, i) => a + i.cantidad, 0)} en carrito` : 'Sin artículos'}</span>
          </div>
          <div className="h-[calc(100%-32px)]">
            <ProductGrid />
          </div>
        </div>

        {/* Carrito — parte inferior */}
        <div className="flex flex-col bg-white dark:bg-slate-900 border-t border-border" style={{ height: '42%' }}>
          <div className="flex items-center justify-between px-3 py-2 border-b border-border">
            <div className="flex items-center gap-2">
              <ShoppingCart className="size-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold text-foreground">Carrito</h2>
              {items.length > 0 && (
                <span className="size-5 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </div>
            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-red-500 transition-colors"
              >
                <Trash2 className="size-3" />
                Vaciar
              </button>
            )}
          </div>
          <div className="flex-1 overflow-hidden px-3 py-2 min-h-0">
            <CartPanel />
          </div>
        </div>
      </div>

      {/* PANEL DERECHO */}
      <div className="w-[40%] flex flex-col bg-slate-50 dark:bg-slate-900 overflow-y-auto">
        <div className="p-4 space-y-5 flex-1">
          {/* === CLIENTE === */}
          <section>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2.5">
              Identificación del cliente
            </h3>

            {/* Tipo cliente */}
            <div className="grid grid-cols-3 gap-1.5 mb-3">
              {tipoClienteOptions.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => setTipoCliente(value)}
                  className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border text-xs font-medium transition-all ${
                    tipoCliente === value
                      ? 'bg-blue-600 border-blue-500 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-border text-muted-foreground hover:border-blue-300 hover:text-foreground'
                  }`}
                >
                  <Icon className="size-4" />
                  <span className="text-center leading-tight">{label}</span>
                </button>
              ))}
            </div>

            {/* Campos según tipo */}
            {tipoCliente === 'natural' && (
              <div className="space-y-2">
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">Nombre completo</Label>
                  <Input placeholder="Pedro Martínez" value={clienteNombre} onChange={(e) => setClienteNombre(e.target.value)} className="h-9 text-sm" />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">Número de cédula</Label>
                  <Input placeholder="1032456789" inputMode="numeric" value={clienteCedula} onChange={(e) => setClienteCedula(e.target.value)} className="h-9 text-sm" />
                </div>
              </div>
            )}

            {tipoCliente === 'empresa' && (
              <div className="space-y-2">
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">Razón social</Label>
                  <Input placeholder="Tech Corp SAS" value={clienteNombre} onChange={(e) => setClienteNombre(e.target.value)} className="h-9 text-sm" />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground mb-1 block">NIT</Label>
                    <Input placeholder="901234567" inputMode="numeric" value={clienteNit} onChange={(e) => setClienteNit(e.target.value)} className="h-9 text-sm" />
                  </div>
                  <div className="w-16">
                    <Label className="text-xs text-muted-foreground mb-1 block">DV</Label>
                    <Input placeholder="0" maxLength={1} value={clienteDv} onChange={(e) => setClienteDv(e.target.value)} className="h-9 text-sm text-center" />
                  </div>
                </div>
              </div>
            )}
          </section>

          <Separator />

          {/* === MÉTODO DE PAGO === */}
          <section>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2.5">
              Método de pago
            </h3>

            <div className="grid grid-cols-3 gap-1.5 mb-3">
              {metodoPagoOptions.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => setMetodoPago(value)}
                  className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border text-xs font-medium transition-all ${
                    metodoPago === value
                      ? 'bg-blue-600 border-blue-500 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-border text-muted-foreground hover:border-blue-300 hover:text-foreground'
                  }`}
                >
                  <Icon className="size-4" />
                  {label}
                </button>
              ))}
            </div>

            {metodoPago === 'efectivo' && (
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">Monto recibido</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={montoEfectivo ? montoEfectivo.toLocaleString('es-CO') : ''}
                    onChange={(e) => setMontoEfectivo(parseInt(e.target.value.replace(/\D/g, ''), 10) || 0)}
                    className="pl-7 h-9 text-sm"
                  />
                </div>
                {montoEfectivo > 0 && montoEfectivo >= total && (
                  <p className="text-xs text-green-600 mt-1 font-medium">
                    Cambio: {formatCOP(montoEfectivo - total - propina)}
                  </p>
                )}
              </div>
            )}

            {metodoPago === 'mixto' && (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">Efectivo</Label>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">$</span>
                    <Input
                      type="text"
                      inputMode="numeric"
                      placeholder="0"
                      value={montoEfectivo ? montoEfectivo.toLocaleString('es-CO') : ''}
                      onChange={(e) => setMontoEfectivo(parseInt(e.target.value.replace(/\D/g, ''), 10) || 0)}
                      className="pl-5 h-9 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">Crédito/Débito</Label>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">$</span>
                    <Input
                      type="text"
                      inputMode="numeric"
                      placeholder="0"
                      value={montoCredito ? montoCredito.toLocaleString('es-CO') : ''}
                      onChange={(e) => setMontoCredito(parseInt(e.target.value.replace(/\D/g, ''), 10) || 0)}
                      className="pl-5 h-9 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}
          </section>

          <Separator />

          {/* === PROPINA === */}
          <section>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2.5">
              Propina (opcional)
            </h3>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                <Input
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  value={propinaStr ? parseInt(propinaStr, 10).toLocaleString('es-CO') : ''}
                  onChange={handlePropinaChange}
                  className="pl-7 h-9 text-sm"
                />
              </div>
              {[2000, 5000, 10000].map((v) => (
                <button
                  key={v}
                  onClick={() => { setPropinaStr(String(v)); setPropina(v) }}
                  className={`px-2.5 h-9 rounded-lg border text-xs font-medium transition-all shrink-0 ${
                    propina === v
                      ? 'bg-amber-500 border-amber-400 text-white'
                      : 'bg-white dark:bg-slate-800 border-border text-muted-foreground hover:border-amber-400'
                  }`}
                >
                  {formatCOP(v)}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* TOTAL + CONFIRMAR — sticky bottom */}
        <div className="sticky bottom-0 bg-slate-50 dark:bg-slate-900 border-t border-border p-4 space-y-3">
          {/* Total summary */}
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-muted-foreground">Total a cobrar</p>
              {propina > 0 && (
                <p className="text-xs text-amber-600">Incluye propina {formatCOP(propina)}</p>
              )}
            </div>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 tabular-nums">
              {formatCOP(total + propina)}
            </p>
          </div>

          <Button
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base gap-2"
            disabled={items.length === 0}
            onClick={() => setModalOpen(true)}
          >
            <Receipt className="size-5" />
            Confirmar venta
          </Button>
        </div>
      </div>

      {/* Modal confirmación */}
      <ConfirmacionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        tipoCliente={tipoCliente}
        clienteInfo={clienteInfo}
        metodoPago={metodoPago}
        montoEfectivo={montoEfectivo}
        montoCredito={montoCredito}
        propina={propina}
        onConfirmado={() => {
          setTipoCliente('final')
          setClienteNombre('')
          setClienteCedula('')
          setClienteNit('')
          setClienteDv('')
          setMetodoPago('efectivo')
          setMontoEfectivo(0)
          setMontoCredito(0)
          setPropinaStr('')
        }}
      />
    </div>
  )
}
