import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { MOCK_USERS, User } from '@/types/delivery'
import { Truck, Shield } from 'lucide-react'

const ROLE_CONFIG = {
  admin: {
    icon: Shield,
    label: 'Panel Administrador',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-700',
  },
  driver: {
    icon: Truck,
    label: 'Panel Chofer',
    bg: 'bg-sky-50',
    iconColor: 'text-sky-600',
  },
}

export function LoginPage() {
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()

  const handleLogin = (user: User) => {
    login(user.id)
    navigate(user.role === 'admin' ? '/admin' : '/driver')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6" style={{ background: '#F0F6FC' }}>
      {/* Logo */}
      <div className="mb-10 text-center">
        <img src="/logo.png" alt="Nexina" className="h-28 mx-auto mb-3" style={{ mixBlendMode: 'multiply' }} />
        <p className="text-sm font-semibold tracking-widest uppercase" style={{ color: '#1565A0' }}>
          Portal de Entregas
        </p>
      </div>

      {/* User cards */}
      <div className="w-full max-w-sm space-y-3">
        <p className="text-xs text-center uppercase tracking-widest mb-5" style={{ color: '#94A3B8' }}>
          Seleccioná tu perfil
        </p>
        {MOCK_USERS.map((user) => {
          const cfg = ROLE_CONFIG[user.role]
          const Icon = cfg.icon
          return (
            <button
              key={user.id}
              onClick={() => handleLogin(user)}
              className="w-full flex items-center gap-4 p-4 text-left transition-all duration-150 active:scale-[0.97]"
              style={{
                background: '#FFFFFF',
                border: '1.5px solid #D6EAF5',
                borderRadius: '18px',
                boxShadow: '0 3px 0 #BAD6EE, 0 6px 16px rgba(21,101,160,0.07)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.boxShadow = '0 1px 0 #BAD6EE, 0 3px 8px rgba(21,101,160,0.10)'
                el.style.transform = 'translateY(2px)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.boxShadow = '0 3px 0 #BAD6EE, 0 6px 16px rgba(21,101,160,0.07)'
                el.style.transform = ''
              }}
            >
              <div className={`p-3 rounded-2xl ${cfg.bg}`}>
                <Icon size={22} className={cfg.iconColor} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-base" style={{ color: '#0D2137' }}>{user.name}</p>
                <p className="text-xs" style={{ color: '#64748B' }}>{cfg.label}</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#BAD6EE" strokeWidth="2.5">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          )
        })}
      </div>

      <p className="mt-8 text-xs text-center" style={{ color: '#BAD6EE' }}>
        Prototipo — sin autenticación real
      </p>
    </div>
  )
}
