import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'

interface Props {
  children: ReactNode
  requiredRole: 'admin' | 'driver'
}

export function ProtectedRoute({ children, requiredRole }: Props) {
  const user = useAuthStore((s) => s.user)

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== requiredRole) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/driver'} replace />
  }

  return <>{children}</>
}
