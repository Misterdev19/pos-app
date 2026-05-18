import type { Sede, Terminal, Usuario, Producto, Venta } from '@/types'

export const SEDE_MOCK: Sede = {
  id: '1',
  nombre: 'Restaurante El Buen Sabor',
  nit: '800076093',
  direccion: 'Calle 50 #23-45',
  telefono: '(604) 234-5678',
  ciudad: 'Medellín',
}

export const TERMINALES_MOCK: Terminal[] = [
  { id: '1', nombre: 'Caja 1', sedeId: '1', estado: 'activa' },
  { id: '2', nombre: 'Caja 2', sedeId: '1', estado: 'activa' },
  { id: '3', nombre: 'Caja 3', sedeId: '1', estado: 'inactiva' },
]

export const USUARIOS_MOCK: Usuario[] = [
  { id: '1', nombre: 'María', apellido: 'García', rol: 'cajero', email: 'maria@elbsabor.com', terminal: 'Caja 1' },
  { id: '2', nombre: 'Carlos', apellido: 'López', rol: 'supervisor', email: 'carlos@elbsabor.com', terminal: 'Caja 2' },
  { id: '3', nombre: 'Admin', apellido: 'Sistema', rol: 'admin', email: 'admin@elbsabor.com', terminal: 'Caja 3' },
]

export const PRODUCTOS_MOCK: Producto[] = [
  { id: '1', nombre: 'Arroz con pollo', precio: 18000, categoria: 'Platos', sku: 'PLT-001', porcentajeIva: 19, stock: 50, activo: true },
  { id: '2', nombre: 'Bandeja paisa', precio: 22000, categoria: 'Platos', sku: 'PLT-002', porcentajeIva: 19, stock: 30, activo: true },
  { id: '3', nombre: 'Jugo de naranja', precio: 5000, categoria: 'Bebidas', sku: 'BEB-001', porcentajeIva: 0, stock: 100, activo: true },
  { id: '4', nombre: 'Agua 500ml', precio: 2500, categoria: 'Bebidas', sku: 'BEB-002', porcentajeIva: 0, stock: 200, activo: true },
  { id: '5', nombre: 'Café americano', precio: 4000, categoria: 'Bebidas', sku: 'BEB-003', porcentajeIva: 0, stock: 80, activo: true },
  { id: '6', nombre: 'Gaseosa', precio: 3500, categoria: 'Bebidas', sku: 'BEB-004', porcentajeIva: 0, stock: 120, activo: true },
  { id: '7', nombre: 'Postre del día', precio: 8000, categoria: 'Postres', sku: 'POS-001', porcentajeIva: 0, stock: 20, activo: true },
  { id: '8', nombre: 'Ensalada mixta', precio: 12000, categoria: 'Ensaladas', sku: 'ENS-001', porcentajeIva: 19, stock: 40, activo: true },
]

export const VENTAS_MOCK: Venta[] = [
  {
    id: '1',
    numero: 'DE-001-0000045',
    items: [
      { producto: PRODUCTOS_MOCK[0], cantidad: 2, precioUnitario: 18000, subtotal: 36000 },
      { producto: PRODUCTOS_MOCK[2], cantidad: 2, precioUnitario: 5000, subtotal: 10000 },
    ],
    subtotal: 38655,
    iva: 7345,
    total: 46000,
    propina: 0,
    cliente: { tipo: 'final' },
    metodoPago: 'efectivo',
    montoEfectivo: 50000,
    estado: 'completada',
    tipoDocumento: 'DE',
    numeroDocumento: 'DE-001-0000045',
    fechaCreacion: new Date('2026-05-18T09:30:00'),
  },
  {
    id: '2',
    numero: 'FE-001-0000046',
    items: [
      { producto: PRODUCTOS_MOCK[1], cantidad: 1, precioUnitario: 22000, subtotal: 22000 },
      { producto: PRODUCTOS_MOCK[6], cantidad: 1, precioUnitario: 8000, subtotal: 8000 },
    ],
    subtotal: 25210,
    iva: 4790,
    total: 30000,
    propina: 2000,
    cliente: { tipo: 'natural', nombre: 'Pedro Martínez', identificacion: '1032456789' },
    metodoPago: 'credito',
    estado: 'completada',
    tipoDocumento: 'FE',
    numeroDocumento: 'FE-001-0000046',
    fechaCreacion: new Date('2026-05-18T10:15:00'),
  },
  {
    id: '3',
    numero: 'FE-001-0000047',
    items: [
      { producto: PRODUCTOS_MOCK[3], cantidad: 3, precioUnitario: 2500, subtotal: 7500 },
      { producto: PRODUCTOS_MOCK[6], cantidad: 2, precioUnitario: 8000, subtotal: 16000 },
    ],
    subtotal: 23500,
    iva: 0,
    total: 23500,
    propina: 3000,
    cliente: { tipo: 'empresa', nombre: 'Tech Corp SAS', nit: '901234567', dv: '1' },
    metodoPago: 'mixto',
    montoEfectivo: 13500,
    montoCredito: 10000,
    estado: 'pendiente_transmision',
    tipoDocumento: 'FE',
    numeroDocumento: undefined,
    fechaCreacion: new Date('2026-05-18T11:00:00'),
  },
  {
    id: '4',
    numero: 'DE-001-0000044',
    items: [
      { producto: PRODUCTOS_MOCK[0], cantidad: 1, precioUnitario: 18000, subtotal: 18000 },
      { producto: PRODUCTOS_MOCK[5], cantidad: 1, precioUnitario: 3500, subtotal: 3500 },
    ],
    subtotal: 18067,
    iva: 3433,
    total: 21500,
    propina: 0,
    cliente: { tipo: 'final' },
    metodoPago: 'efectivo',
    montoEfectivo: 25000,
    estado: 'completada',
    tipoDocumento: 'DE',
    numeroDocumento: 'DE-001-0000044',
    fechaCreacion: new Date('2026-05-18T08:45:00'),
  },
]

export const formatCOP = (amount: number): string =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)

export const CATEGORIAS = ['Todos', 'Platos', 'Bebidas', 'Postres', 'Ensaladas']

export const RESUMEN_TURNO_MOCK = {
  totalEfectivo: 67500,
  totalCredito: 30000,
  totalDevoluciones: 8000,
  totalPropinas: 5000,
  numeroTransacciones: 4,
  transaccionesPendientes: 1,
}
