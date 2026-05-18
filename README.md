# POS E-document — Sistema de Punto de Venta con Facturación Electrónica DIAN

Demo frontend funcional de un sistema POS para tiendas pequeñas y restaurantes en Colombia, con emisión de documentos electrónicos ante la DIAN.

---

## Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 6 | Tipado estático |
| Vite | 8 | Bundler y dev server |
| React Router | 6 | Navegación SPA |
| Zustand | Latest | Estado global |
| Tailwind CSS | 4 | Estilos utilitarios |
| Shadcn/ui (radix-nova) | Latest | Componentes base |
| Radix UI | 1.4 | Primitivos accesibles (Dialog, Select) |
| Lucide React | Latest | Iconografía |

---

## Inicio rápido

```bash
npm install
npm run dev
```

La aplicación corre en `http://localhost:5173`

### Build de producción

```bash
npm run build
npm run preview
```

---

## Credenciales de demo

| Email | Rol | Contraseña |
|---|---|---|
| `maria@elbsabor.com` | Cajero | `1234` |
| `carlos@elbsabor.com` | Supervisor | `1234` |
| `admin@elbsabor.com` | Administrador | `1234` |

Sede de prueba: **Restaurante El Buen Sabor** — NIT 800076093

---

## Flujo de navegación

```
/login
  └── /turno/apertura          ← Definir monto inicial de caja
        └── /pos/venta         ← Pantalla principal de caja
        └── /pos/devoluciones  ← Gestión de notas crédito
        └── /turno/cierre      ← Arqueo y cierre de turno

/admin                         ← Panel administrativo
  ├── /admin/productos
  ├── /admin/usuarios
  ├── /admin/terminales
  └── /admin/sedes
```

---

## Módulos implementados

### Login (`/login`)
- Formulario con email, contraseña y selector de terminal
- Validación contra usuarios mock
- 3 terminales disponibles (Caja 1, Caja 2, Caja 3)

### Apertura de turno (`/turno/apertura`)
- Registro del monto inicial en caja (formato COP)
- Montos sugeridos de acceso rápido
- Muestra terminal, cajero, fecha y hora de apertura

### POS — Venta (`/pos/venta`)
- **Panel izquierdo:** Catálogo de productos con búsqueda, filtro por categoría y carrito con controles de cantidad
- **Panel derecho:** Identificación del cliente (Consumidor Final / Persona Natural / Empresa), método de pago (Efectivo / Crédito / Mixto), campo de propina
- **Modal de confirmación:** Resumen → `Transmitiendo a DIAN...` → Documento registrado con número de folio

### POS — Devoluciones (`/pos/devoluciones`)
- Búsqueda por número de documento, NIT o nombre de cliente
- Panel de detalle con ítems de la venta original
- Generación de Nota Crédito Electrónica con simulación de transmisión DIAN

### Cierre de turno (`/turno/cierre`)
- Resumen de ventas en efectivo, crédito, devoluciones y propinas
- Campo de arqueo (monto físico contado)
- Diferencia calculada automáticamente (sobrante / faltante)
- Alerta de transacciones pendientes de transmisión
- Botón de cierre forzado (visible solo para Supervisor/Admin)

### Panel Admin (`/admin`)
- Dashboard con 4 métricas clave y gráfico de ventas de 7 días
- CRUD visual (mock) de Productos, Usuarios, Terminales y Sedes
- Configuración DIAN de la sede (resolución, prefijos FE/DE, régimen)

---

## Estructura del proyecto

```
src/
├── types/
│   └── index.ts              # Tipos TypeScript (Usuario, Producto, Venta, etc.)
├── constants/
│   └── index.ts              # Datos mock + helper formatCOP()
├── store/
│   ├── slices/
│   │   ├── authSlice.ts      # Autenticación y sesión
│   │   ├── turnoSlice.ts     # Estado del turno activo
│   │   └── cartSlice.ts      # Carrito de venta
│   └── index.ts              # Re-exportaciones
├── layouts/
│   ├── AuthLayout.tsx        # Wrapper centrado para login
│   ├── PosLayout.tsx         # Header + nav lateral + outlet
│   └── AdminLayout.tsx       # Sidebar fijo + outlet
├── components/
│   ├── ui/                   # Componentes Shadcn/ui
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── separator.tsx
│   │   └── table.tsx
│   ├── pos/
│   │   ├── ProductGrid.tsx       # Catálogo con búsqueda y categorías
│   │   ├── CartPanel.tsx         # Lista del carrito con totales
│   │   └── ConfirmacionModal.tsx # Modal pago + emisión DIAN
│   └── shared/
│       ├── ProtectedRoute.tsx    # Guard: requiere autenticación
│       └── TurnoRequerido.tsx    # Guard: requiere turno abierto
├── pages/
│   ├── auth/
│   │   └── LoginPage.tsx
│   ├── turn/
│   │   ├── AperturaTurnoPage.tsx
│   │   └── CierreTurnoPage.tsx
│   ├── pos/
│   │   ├── VentaPage.tsx
│   │   └── DevolucionesPage.tsx
│   └── admin/
│       ├── AdminDashboardPage.tsx
│       ├── ProductosPage.tsx
│       ├── UsuariosPage.tsx
│       ├── TerminalesPage.tsx
│       └── SedesPage.tsx
├── lib/
│   └── utils.ts              # cn() helper
└── App.tsx                   # Árbol de rutas con React Router
```

---

## Datos mock incluidos

### Productos (8)
| Producto | Precio | Categoría | IVA |
|---|---|---|---|
| Arroz con pollo | $18.000 | Platos | 19% |
| Bandeja paisa | $22.000 | Platos | 19% |
| Jugo de naranja | $5.000 | Bebidas | 0% |
| Agua 500ml | $2.500 | Bebidas | 0% |
| Café americano | $4.000 | Bebidas | 0% |
| Gaseosa | $3.500 | Bebidas | 0% |
| Postre del día | $8.000 | Postres | 0% |
| Ensalada mixta | $12.000 | Ensaladas | 19% |

### Tipos de documento emitidos
- **FE** — Factura Electrónica (clientes Empresa/Persona Natural)
- **DE** — Documento Equivalente (Consumidor Final)
- **NC** — Nota Crédito (devoluciones)

---

## Configuración de path aliases

```
@/* → src/*
```

Configurado en `tsconfig.json` (raíz) y `src/tsconfig.json`.

---

## Notas de implementación

- **Sin backend:** Toda la data es estática (mock). No hay llamadas HTTP reales.
- **Transmisión DIAN simulada:** El modal muestra un estado de carga de ~2 segundos y genera un número de documento aleatorio.
- **IVA incluido en precio:** El cálculo extrae la base gravable y el IVA del precio total (`precio / 1.19`).
- **Propina:** Campo opcional visible siempre (configuración de restaurante). Se suma al total a cobrar pero no aparece en el documento fiscal.
- **Modo oscuro:** Soportado vía clase `.dark` en el elemento `<html>`. Los layouts POS/Auth usan colores `slate-900` directos independientemente del tema.
- **Optimizado para táctil:** Botones mínimo 40px de altura, grid de productos con tap targets amplios.
