export interface Usuario {
  id: string
  nombre: string
  apellido: string
  rol: 'cajero' | 'supervisor' | 'admin'
  email: string
  terminal: string
}

export interface Terminal {
  id: string
  nombre: string
  sedeId: string
  estado: 'activa' | 'inactiva'
}

export interface Sede {
  id: string
  nombre: string
  nit: string
  direccion: string
  telefono: string
  ciudad: string
}

export interface Producto {
  id: string
  nombre: string
  precio: number
  categoria: string
  sku: string
  porcentajeIva: number
  stock: number
  activo: boolean
}

export interface ItemCarrito {
  producto: Producto
  cantidad: number
  precioUnitario: number
  subtotal: number
}

export interface Turno {
  id: string
  terminalId: string
  terminalNombre: string
  usuarioId: string
  usuarioNombre: string
  montoInicial: number
  fechaApertura: Date
  fechaCierre?: Date
  estado: 'abierto' | 'cerrado'
}

export type TipoCliente = 'final' | 'natural' | 'empresa'
export type MetodoPago = 'efectivo' | 'credito' | 'mixto'
export type TipoDocumento = 'FE' | 'DE' | 'NC'
export type EstadoVenta = 'completada' | 'anulada' | 'pendiente_transmision'

export interface Cliente {
  tipo: TipoCliente
  nombre?: string
  identificacion?: string
  nit?: string
  dv?: string
}

export interface Venta {
  id: string
  numero: string
  items: ItemCarrito[]
  subtotal: number
  iva: number
  total: number
  propina: number
  cliente: Cliente
  metodoPago: MetodoPago
  montoEfectivo?: number
  montoCredito?: number
  estado: EstadoVenta
  tipoDocumento: TipoDocumento
  numeroDocumento?: string
  fechaCreacion: Date
}

export interface ResumenTurno {
  totalEfectivo: number
  totalCredito: number
  totalDevoluciones: number
  totalPropinas: number
  numeroTransacciones: number
  transaccionesPendientes: number
}
