import { useState } from 'react'
import { Search, Plus } from 'lucide-react'
import { PRODUCTOS_MOCK, CATEGORIAS, formatCOP } from '@/constants'
import { useCartStore } from '@/store'
import { Input } from '@/components/ui/input'
import type { Producto } from '@/types'

export default function ProductGrid() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')
  const { addItem } = useCartStore()

  const productosFiltrados = PRODUCTOS_MOCK.filter((p) => {
    const coincideCategoria = categoriaActiva === 'Todos' || p.categoria === categoriaActiva
    const coincideBusqueda =
      busqueda === '' ||
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.sku.toLowerCase().includes(busqueda.toLowerCase())
    return coincideCategoria && coincideBusqueda && p.activo
  })

  const categoriaColors: Record<string, string> = {
    Platos: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    Bebidas: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    Postres: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    Ensaladas: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  }

  return (
    <div className="flex flex-col h-full">
      {/* Búsqueda */}
      <div className="p-3 pb-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Buscar producto o código..."
            className="pl-9 h-9 text-sm"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      {/* Categorías */}
      <div className="flex gap-1.5 px-3 pb-2 overflow-x-auto shrink-0">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoriaActiva(cat)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              categoriaActiva === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de productos */}
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        {productosFiltrados.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
            <Search className="size-8 mb-2 opacity-30" />
            <p className="text-sm">No se encontraron productos</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {productosFiltrados.map((producto) => (
              <ProductCard
                key={producto.id}
                producto={producto}
                onAdd={() => addItem(producto)}
                colorClass={categoriaColors[producto.categoria] ?? 'bg-slate-100 text-slate-600'}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ProductCard({
  producto,
  onAdd,
  colorClass,
}: {
  producto: Producto
  onAdd: () => void
  colorClass: string
}) {
  return (
    <button
      onClick={onAdd}
      className="group relative flex flex-col items-start text-left bg-white dark:bg-slate-800 border border-border rounded-xl p-3 hover:border-blue-400 hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
    >
      {/* Categoría badge */}
      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md mb-2 ${colorClass}`}>
        {producto.categoria}
      </span>

      {/* Nombre */}
      <p className="text-sm font-semibold text-foreground leading-snug mb-1">{producto.nombre}</p>

      {/* SKU */}
      <p className="text-[10px] text-muted-foreground mb-2">{producto.sku}</p>

      {/* Precio + botón */}
      <div className="flex items-center justify-between w-full mt-auto">
        <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
          {formatCOP(producto.precio)}
        </span>
        <div className="size-6 rounded-full bg-blue-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Plus className="size-3.5 text-white" />
        </div>
      </div>

      {/* IVA indicator */}
      {producto.porcentajeIva > 0 && (
        <span className="absolute top-2 right-2 text-[9px] text-muted-foreground bg-muted px-1 rounded">
          +IVA
        </span>
      )}
    </button>
  )
}
