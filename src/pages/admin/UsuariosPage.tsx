import { Plus, Pencil, Users, ShieldCheck, UserCog } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { USUARIOS_MOCK } from '@/constants'

const rolConfig = {
  cajero: { label: 'Cajero', variant: 'success' as const, icon: Users },
  supervisor: { label: 'Supervisor', variant: 'warning' as const, icon: ShieldCheck },
  admin: { label: 'Administrador', variant: 'blue' as const, icon: UserCog },
}

export default function UsuariosPage() {
  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Usuarios</h1>
          <p className="text-muted-foreground text-sm mt-0.5">{USUARIOS_MOCK.length} usuarios registrados</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Plus className="size-4" />
          Nuevo usuario
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {(['cajero', 'supervisor', 'admin'] as const).map((rol) => {
          const { label, icon: Icon } = rolConfig[rol]
          const count = USUARIOS_MOCK.filter((u) => u.rol === rol).length
          return (
            <Card key={rol}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="size-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Icon className="size-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xl font-bold">{count}</p>
                  <p className="text-xs text-muted-foreground">{label}{count !== 1 ? 's' : ''}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Tabla */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Listado de usuarios</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Usuario</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Terminal asignada</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {USUARIOS_MOCK.map((u) => {
                const { label, variant } = rolConfig[u.rol]
                return (
                  <TableRow key={u.id}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div className="size-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                          <span className="text-white text-xs font-bold">
                            {u.nombre[0]}{u.apellido[0]}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{u.nombre} {u.apellido}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                    <TableCell>
                      <Badge variant={variant}>{label}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">{u.terminal}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="success">Activo</Badge>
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
