import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { useDeliveryStore } from '@/store/useDeliveryStore'
import { Delivery } from '@/types/delivery'
import { KPICards } from '@/components/admin/KPICards'
import { DeliveryFilters, Filters } from '@/components/admin/DeliveryFilters'
import { DeliveryTable } from '@/components/admin/DeliveryTable'
import { DeliveryDetail } from '@/components/admin/DeliveryDetail'
import { LogOut, LayoutDashboard } from 'lucide-react'

const DEFAULT_FILTERS: Filters = { status: 'all', driverId: '', search: '' }

export function AdminPage() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const deliveries = useDeliveryStore((s) => s.deliveries)
  const navigate = useNavigate()

  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [selected, setSelected] = useState<Delivery | null>(null)

  const filtered = useMemo(() => {
    return deliveries.filter((d) => {
      if (filters.status !== 'all' && d.status !== filters.status) return false
      if (filters.driverId && d.assignedDriverId !== filters.driverId) return false
      if (filters.search) {
        const q = filters.search.toLowerCase()
        if (!d.orderNumber.toLowerCase().includes(q) && !d.clientName.toLowerCase().includes(q)) return false
      }
      return true
    })
  }, [deliveries, filters])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-[#D6EAF5] fixed inset-y-0 left-0 z-20 shadow-[4px_0_24px_rgba(99,102,241,0.06)]">
        {/* Logo */}
        <div className="flex items-center px-5 py-4 border-b border-[#D6EAF5]">
          <img src="/logo.png" alt="Nexina" className="h-10" />
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3">
          <div
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[#1565A0] font-semibold text-sm"
            style={{ background: '#EBF5FD', border: '1.5px solid #BAD6EE' }}
          >
            <LayoutDashboard size={16} />
            Entregas
          </div>
        </nav>

        {/* User + logout */}
        <div className="p-4 border-t border-[#D6EAF5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#0D2137]">{user?.name}</p>
              <p className="text-xs text-muted capitalize">{user?.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-red-50 hover:text-danger text-muted rounded-xl transition-colors"
              title="Cerrar sesión"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top header (mobile + desktop) */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-[#D6EAF5] px-4 lg:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center lg:hidden">
            <img src="/logo.png" alt="Nexina" className="h-8" />
          </div>
          <div className="hidden lg:block">
            <h1 className="font-display font-bold text-xl text-[#0D2137]">Panel de Entregas</h1>
          </div>
          <button
            onClick={handleLogout}
            className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-muted hover:text-danger hover:bg-danger/10 border border-border transition-colors"
          >
            <LogOut size={14} />
            Salir
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6 space-y-5 max-w-6xl mx-auto w-full">
          <KPICards deliveries={deliveries} />
          <DeliveryFilters filters={filters} onChange={setFilters} />
          <p className="text-xs text-muted">
            {filtered.length} entrega{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
          </p>
          <DeliveryTable deliveries={filtered} onSelect={setSelected} />
        </main>
      </div>

      {/* Detail panel */}
      {selected && (
        <DeliveryDetail
          delivery={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}
