import { create } from 'zustand'
import type { ItemCarrito, Producto } from '@/types'

interface CartState {
  items: ItemCarrito[]
  propina: number
  addItem: (producto: Producto) => void
  removeItem: (productoId: string) => void
  updateCantidad: (productoId: string, cantidad: number) => void
  setPropina: (valor: number) => void
  clearCart: () => void
  getSubtotal: () => number
  getIva: () => number
  getTotal: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  propina: 0,

  addItem: (producto) => {
    const items = get().items
    const existing = items.find((i) => i.producto.id === producto.id)
    if (existing) {
      set({
        items: items.map((i) =>
          i.producto.id === producto.id
            ? { ...i, cantidad: i.cantidad + 1, subtotal: (i.cantidad + 1) * i.precioUnitario }
            : i,
        ),
      })
    } else {
      set({
        items: [
          ...items,
          { producto, cantidad: 1, precioUnitario: producto.precio, subtotal: producto.precio },
        ],
      })
    }
  },

  removeItem: (productoId) =>
    set({ items: get().items.filter((i) => i.producto.id !== productoId) }),

  updateCantidad: (productoId, cantidad) => {
    if (cantidad <= 0) {
      get().removeItem(productoId)
      return
    }
    set({
      items: get().items.map((i) =>
        i.producto.id === productoId
          ? { ...i, cantidad, subtotal: cantidad * i.precioUnitario }
          : i,
      ),
    })
  },

  setPropina: (valor) => set({ propina: valor }),

  clearCart: () => set({ items: [], propina: 0 }),

  getSubtotal: () => {
    const total = get().items.reduce((acc, i) => acc + i.subtotal, 0)
    return Math.round(total / 1.19)
  },

  getIva: () => {
    return get().items.reduce((acc, i) => {
      if (i.producto.porcentajeIva > 0) {
        const base = i.subtotal / (1 + i.producto.porcentajeIva / 100)
        return acc + Math.round(i.subtotal - base)
      }
      return acc
    }, 0)
  },

  getTotal: () => get().items.reduce((acc, i) => acc + i.subtotal, 0),
}))
