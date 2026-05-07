import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User, MOCK_USERS } from '@/types/delivery'

interface AuthState {
  user: User | null
  login: (userId: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (userId) => {
        const user = MOCK_USERS.find((u) => u.id === userId) ?? null
        set({ user })
      },
      logout: () => set({ user: null }),
    }),
    { name: 'logitrack-auth' }
  )
)
