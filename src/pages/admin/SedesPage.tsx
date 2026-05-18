import { Building2, MapPin, Phone, Hash, Pencil, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SEDE_MOCK, TERMINALES_MOCK } from '@/constants'

export default function SedesPage() {
  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sedes</h1>
          <p className="text-muted-foreground text-sm mt-0.5">1 sede registrada</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Building2 className="size-4" />
          Nueva sede
        </Button>
      </div>

      {/* Sede principal */}
      <Card className="border-blue-200 dark:border-blue-800">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
                <Building2 className="size-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg">{SEDE_MOCK.nombre}</CardTitle>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="success">Activa</Badge>
                  <Badge variant="blue">Principal</Badge>
                  <span className="text-xs text-muted-foreground">Habilitada DIAN</span>
                </div>
              </div>
            </div>
            <Button size="sm" variant="outline" className="gap-1.5">
              <Pencil className="size-3.5" />
              Editar
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Info grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-start gap-2.5">
              <Hash className="size-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">NIT</p>
                <p className="text-sm font-semibold">{SEDE_MOCK.nit}-{Math.floor(Math.random() * 9)}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="size-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Dirección</p>
                <p className="text-sm font-semibold">{SEDE_MOCK.direccion}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Globe className="size-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Ciudad</p>
                <p className="text-sm font-semibold">{SEDE_MOCK.ciudad}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="size-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Teléfono</p>
                <p className="text-sm font-semibold">{SEDE_MOCK.telefono}</p>
              </div>
            </div>
          </div>

          {/* Configuración DIAN */}
          <div className="rounded-xl border border-border p-4 space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Configuración DIAN</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Tipo facturador', value: 'Gran contribuyente' },
                { label: 'Régimen', value: 'Régimen común' },
                { label: 'Responsable IVA', value: 'Sí' },
                { label: 'Prefijo FE', value: 'FE-001' },
                { label: 'Prefijo DE', value: 'DE-001' },
                { label: 'Resolución DIAN', value: '18764000001234' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center py-1.5 border-b border-border last:border-0">
                  <span className="text-xs text-muted-foreground">{label}</span>
                  <span className="text-xs font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Terminales */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Terminales ({TERMINALES_MOCK.length})
            </h3>
            <div className="flex gap-2 flex-wrap">
              {TERMINALES_MOCK.map((t) => (
                <div
                  key={t.id}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium ${
                    t.estado === 'activa'
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400'
                      : 'bg-slate-100 dark:bg-slate-800 border-border text-muted-foreground'
                  }`}
                >
                  <div className={`size-1.5 rounded-full ${t.estado === 'activa' ? 'bg-green-500' : 'bg-slate-400'}`} />
                  {t.nombre}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info adicional */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total ventas mes', value: '$1.287.500', color: 'text-green-600' },
          { label: 'Documentos emitidos', value: '87', color: 'text-blue-600' },
          { label: 'Pendientes DIAN', value: '1', color: 'text-amber-600' },
        ].map(({ label, value, color }) => (
          <Card key={label}>
            <CardContent className="p-4">
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
