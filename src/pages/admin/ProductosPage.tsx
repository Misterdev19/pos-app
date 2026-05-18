import { useState } from 'react'
import { Search, Plus, Pencil, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { PRODUCTOS_MOCK, formatCOP } from '@/constants'

const categoriaColor: Record<string, string> = {
  Platos: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  Bebidas: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Postres: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
  Ensaladas: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
}

export default function ProductosPage() {
  const [busqueda, setBusqueda] = useState('')

  const productosFiltrados = PRODUCTOS_MOCK.filter(
    (p) =>
      busqueda === '' ||
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.sku.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.categoria.toLowerCase().includes(busqueda.toLowerCase()),
  )

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Productos</h1>
          <p className="text-muted-foreground text-sm mt-0.5">{PRODUCTOS_MOCK.length} productos registrados</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus className="size-4" />
          Nuevo producto
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total productos', value: PRODUCTOS_MOCK.length, color: 'text-blue-600' },
          { label: 'Activos', value: PRODUCTOS_MOCK.filter((p) => p.activo).length, color: 'text-green-600' },
          { label: 'Con IVA', value: PRODUCTOS_MOCK.filter((p) => p.porcentajeIva > 0).length, color: 'text-amber-600' },
          { label: 'Categorías', value: new Set(PRODUCTOS_MOCK.map((p) => p.categoria)).size, color: 'text-purple-600' },
        ].map(({ label, value, color }) => (
          <Card key={label}>
            <CardContent className="p-4">
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabla */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm flex items-center gap-2">
              <Package className="size-4 text-muted-foreground" />
              Catálogo de productos
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <Input
                placeholder="Buscar..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-8 h-8 text-sm"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead className="text-right">Precio</TableHead>
                <TableHead className="text-center">IVA</TableHead>
                <TableHead className="text-center">Stock</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {productosFiltrados.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{p.sku}</TableCell>
                  <TableCell className="font-medium text-sm">{p.nombre}</TableCell>
                  <TableCell>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${categoriaColor[p.categoria] ?? 'bg-slate-100 text-slate-600'}`}>
                      {p.categoria}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-semibold text-sm">{formatCOP(p.precio)}</TableCell>
                  <TableCell className="text-center">
                    {p.porcentajeIva > 0 ? (
                      <Badge variant="warning">{p.porcentajeIva}%</Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">Excluido</span>
                    )}
                  </TableCell>
                  <TableCell className="text-center text-sm">{p.stock}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={p.activo ? 'success' : 'outline'}>
                      {p.activo ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="icon-xs" variant="ghost" className="text-muted-foreground">
                      <Pencil className="size-3.5" />
                    </Button>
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
