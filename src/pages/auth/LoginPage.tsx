import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LogIn, Monitor } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/store'
import { USUARIOS_MOCK, TERMINALES_MOCK } from '@/constants'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [usuario, setUsuario] = useState('maria@elbsabor.com')
  const [password, setPassword] = useState('1234')
  const [terminalId, setTerminalId] = useState('1')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const terminalesActivas = TERMINALES_MOCK.filter((t) => t.estado === 'activa')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    await new Promise((r) => setTimeout(r, 800))

    const user = USUARIOS_MOCK.find((u) => u.email === usuario)
    const terminal = TERMINALES_MOCK.find((t) => t.id === terminalId)

    if (!user || password !== '1234') {
      setError('Credenciales inválidas. Use contraseña: 1234')
      setLoading(false)
      return
    }

    login(user, terminal?.nombre ?? 'Caja 1', terminalId)
    navigate('/turno/apertura')
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-1">Iniciar sesión</h2>
      <p className="text-slate-400 text-sm mb-6">Ingrese sus credenciales para continuar</p>

      <form onSubmit={handleLogin} className="space-y-4">
        {/* Usuario */}
        <div className="space-y-1.5">
          <Label className="text-slate-300">Usuario</Label>
          <Input
            type="email"
            placeholder="usuario@email.com"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/30"
            required
          />
        </div>

        {/* Contraseña */}
        <div className="space-y-1.5">
          <Label className="text-slate-300">Contraseña</Label>
          <div className="relative">
            <Input
              type={showPass ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/30 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
            >
              {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>

        {/* Terminal */}
        <div className="space-y-1.5">
          <Label className="text-slate-300 flex items-center gap-1.5">
            <Monitor className="size-3.5" />
            Terminal de caja
          </Label>
          <div className="grid grid-cols-3 gap-2">
            {terminalesActivas.map((terminal) => (
              <button
                key={terminal.id}
                type="button"
                onClick={() => setTerminalId(terminal.id)}
                className={`py-2.5 rounded-lg border text-sm font-medium transition-all ${
                  terminalId === terminal.id
                    ? 'bg-blue-600 border-blue-500 text-white shadow-sm'
                    : 'bg-slate-900/50 border-slate-600 text-slate-300 hover:border-slate-400'
                }`}
              >
                {terminal.nombre}
              </button>
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-900/30 border border-red-700/50 rounded-lg px-3 py-2.5 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Submit */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-semibold mt-2 gap-2"
        >
          {loading ? (
            <>
              <svg className="size-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Verificando...
            </>
          ) : (
            <>
              <LogIn className="size-4" />
              Ingresar al sistema
            </>
          )}
        </Button>
      </form>

      {/* Demo hint */}
      <div className="mt-5 p-3 bg-slate-700/40 rounded-lg border border-slate-600/50">
        <p className="text-xs text-slate-400 font-medium mb-1">Cuentas de demo:</p>
        <div className="space-y-0.5">
          {USUARIOS_MOCK.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setUsuario(u.email)}
              className="flex items-center gap-2 w-full text-left text-xs text-slate-400 hover:text-slate-200 transition-colors py-0.5"
            >
              <span className={`size-1.5 rounded-full ${u.rol === 'admin' ? 'bg-purple-400' : u.rol === 'supervisor' ? 'bg-amber-400' : 'bg-green-400'}`} />
              <span>{u.email}</span>
              <span className="text-slate-500 capitalize">({u.rol})</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-1.5">Contraseña: 1234</p>
      </div>
    </div>
  )
}
