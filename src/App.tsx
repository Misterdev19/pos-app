import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import AuthLayout from '@/layouts/AuthLayout'
import PosLayout from '@/layouts/PosLayout'
import AdminLayout from '@/layouts/AdminLayout'
import ProtectedRoute from '@/components/shared/ProtectedRoute'
import TurnoRequerido from '@/components/shared/TurnoRequerido'

import LoginPage from '@/pages/auth/LoginPage'
import AperturaTurnoPage from '@/pages/turn/AperturaTurnoPage'
import CierreTurnoPage from '@/pages/turn/CierreTurnoPage'
import VentaPage from '@/pages/pos/VentaPage'
import DevolucionesPage from '@/pages/pos/DevolucionesPage'
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage'
import ProductosPage from '@/pages/admin/ProductosPage'
import UsuariosPage from '@/pages/admin/UsuariosPage'
import TerminalesPage from '@/pages/admin/TerminalesPage'
import SedesPage from '@/pages/admin/SedesPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Protegido: requiere auth */}
        <Route element={<ProtectedRoute />}>
          {/* Apertura / Cierre de turno — sin PosLayout */}
          <Route path="/turno/apertura" element={<AperturaTurnoPage />} />
          <Route path="/turno/cierre" element={<CierreTurnoPage />} />

          {/* POS — requiere turno activo */}
          <Route element={<TurnoRequerido />}>
            <Route element={<PosLayout />}>
              <Route path="/pos/venta" element={<VentaPage />} />
              <Route path="/pos/devoluciones" element={<DevolucionesPage />} />
            </Route>
          </Route>

          {/* Admin */}
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/productos" element={<ProductosPage />} />
            <Route path="/admin/usuarios" element={<UsuariosPage />} />
            <Route path="/admin/terminales" element={<TerminalesPage />} />
            <Route path="/admin/sedes" element={<SedesPage />} />
          </Route>
        </Route>

        {/* Catch-all → login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
