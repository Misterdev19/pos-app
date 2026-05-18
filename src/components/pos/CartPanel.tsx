import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/store'
import { formatCOP } from '@/constants'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'

export default function CartPanel() {
  const { items, removeItem, updateCantidad, getSubtotal, getIva, getTotal } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3">
        <ShoppingCart className="size-10 opacity-20" />
        <div className="text-center">
          <p className="text-sm font-medium">Carrito vacío</p>
          <p className="text-xs">Toca un producto para agregarlo</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* Items */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1">
        {items.map((item) => (
          <div
            key={item.producto.id}
            className="flex items-center gap-2 bg-white dark:bg-slate-800 rounded-lg px-3 py-2.5 border border-border"
          >
            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{item.producto.nombre}</p>
              <p className="text-xs text-muted-foreground">{formatCOP(item.precioUnitario)} c/u</p>
            </div>

            {/* Cantidad */}
            <div className="flex items-center gap-1 shrink-0">
              <Button
                size="icon-xs"
                variant="outline"
                onClick={() => updateCantidad(item.producto.id, item.cantidad - 1)}
              >
                <Minus className="size-3" />
              </Button>
              <span className="w-6 text-center text-sm font-semibold">{item.cantidad}</span>
              <Button
                size="icon-xs"
                variant="outline"
                onClick={() => updateCantidad(item.producto.id, item.cantidad + 1)}
              >
                <Plus className="size-3" />
              </Button>
            </div>

            {/* Subtotal */}
            <div className="text-right shrink-0 min-w-[70px]">
              <p className="text-sm font-semibold">{formatCOP(item.subtotal)}</p>
            </div>

            {/* Eliminar */}
            <button
              onClick={() => removeItem(item.producto.id)}
              className="text-muted-foreground hover:text-red-500 transition-colors shrink-0 p-1"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Totales */}
      <div className="pt-3 mt-2 border-t border-border space-y-1.5">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Subtotal (sin IVA)</span>
          <span>{formatCOP(getSubtotal())}</span>
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>IVA (19%)</span>
          <span>{formatCOP(getIva())}</span>
        </div>
        <Separator />
        <div className="flex justify-between text-base font-bold text-foreground">
          <span>TOTAL</span>
          <span className="text-blue-600 dark:text-blue-400">{formatCOP(getTotal())}</span>
        </div>
      </div>
    </div>
  )
}
