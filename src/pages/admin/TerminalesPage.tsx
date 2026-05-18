import { Plus, Pencil, Monitor, Wifi, WifiOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { TERMINALES_MOCK, USUARIOS_MOCK, SEDE_MOCK } from '@/constants'

export default function TerminalesPage() {
  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Terminales</h1>
          <p className="text-muted-foreground text-sm mt-0.5">{TERMINALES_MOCK.length} terminales registradas</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus className="size-4" />
          Agregar terminal
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-green-600">{TERMINALES_MOCK.filter((t) => t.estado === 'activa').length}</p>
            <p className="text-xs text-muted-foreground">Activas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-slate-400">{TERMINALES_MOCK.filter((t) => t.estado === 'inactiva').length}</p>
            <p className="text-xs text-muted-foreground">Inactivas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-blue-600">{TERMINALES_MOCK.length}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </CardContent>
        </Card>
      </div>

      {/* Cards de terminales */}
      <div className="grid grid-cols-3 gap-4 mb-2">
        {TERMINALES_MOCK.map((terminal) => {
          const usuarioAsignado = USUARIOS_MOCK.find((u) => u.terminal === terminal.nombre)
          const isActiva = terminal.estado === 'activa'
          return (
            <Card key={terminal.id} className={!isActiva ? 'opacity-60' : ''}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className={`size-10 rounded-xl flex items-center justify-center ${isActiva ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-slate-100 dark:bg-slate-800'}`}>
                    <Monitor className={`size-5 ${isActiva ? 'text-blue-600' : 'text-slate-400'}`} />
                  </div>
                  <Badge variant={isActiva ? 'success' : 'outline'}>
                    {isActiva ? (
                      <span className="flex items-center gap-1"><Wifi className="size-2.5" /> Activa</span>
                    ) : (
                      <span className="flex items-center gap-1"><WifiOff className="size-2.5" /> Inactiva</span>
                    )}
                  </Badge>
                </div>
                <p className="font-bold text-foreground">{terminal.nombre}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{SEDE_MOCK.nombre}</p>
                {usuarioAsignado && (
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                    <div className="size-6 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-white text-[9px] font-bold">
                        {usuarioAsignado.nombre[0]}{usuarioAsignado.apellido[0]}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {usuarioAsignado.nombre} {usuarioAsignado.apellido}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Tabla detalle */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Detalle de terminales</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Sede</TableHead>
                <TableHead>Cajero asignado</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {TERMINALES_MOCK.map((t) => {
                const cajero = USUARIOS_MOCK.find((u) => u.terminal === t.nombre)
                return (
                  <TableRow key={t.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">{t.id}</TableCell>
                    <TableCell className="font-medium text-sm">{t.nombre}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{SEDE_MOCK.nombre}</TableCell>
                    <TableCell className="text-sm">
                      {cajero ? `${cajero.nombre} ${cajero.apellido}` : <span className="text-muted-foreground">Sin asignar</span>}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={t.estado === 'activa' ? 'success' : 'outline'} className="capitalize">
                        {t.estado}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="icon-xs" variant="ghost" className="text-muted-foreground">
                        <Pencil className="size-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
