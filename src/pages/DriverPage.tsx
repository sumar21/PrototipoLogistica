import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { useDeliveryStore } from '@/store/useDeliveryStore'
import { DeliveryCard } from '@/components/driver/DeliveryCard'
import { ConfirmDeliveryFlow } from '@/components/driver/ConfirmDeliveryFlow'
import { FailDeliveryModal } from '@/components/driver/FailDeliveryModal'
import { AddDeliveryForm } from '@/components/driver/AddDeliveryForm'
import { DeliveryProof } from '@/types/delivery'
import { LogOut, ListTodo, Plus, Bell, Package } from 'lucide-react'

type Tab = 'deliveries' | 'add'

const STATUS_SORT = { in_progress: 0, pending: 1, delivered: 2, failed: 3 }

export function DriverPage() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const { deliveries, confirmDelivery, failDelivery } = useDeliveryStore()
  const navigate = useNavigate()

  const [tab, setTab] = useState<Tab>('deliveries')
  const [confirmingId, setConfirmingId] = useState<string | null>(null)
  const [failingId, setFailingId] = useState<string | null>(null)

  const myDeliveries = useMemo(
    () =>
      deliveries
        .filter((d) => d.assignedDriverId === user?.id)
        .sort((a, b) => STATUS_SORT[a.status] - STATUS_SORT[b.status]),
    [deliveries, user?.id]
  )

  const pendingCount = myDeliveries.filter(
    (d) => d.status === 'pending' || d.status === 'in_progress'
  ).length

  const confirmingDelivery = confirmingId
    ? myDeliveries.find((d) => d.id === confirmingId)
    : null

  const failingDelivery = failingId
    ? myDeliveries.find((d) => d.id === failingId)
    : null

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleConfirm = (id: string, proof: DeliveryProof) => {
    // TODO: in production PATCH /api/deliveries/:id/confirm with proof
    confirmDelivery(id, proof)
  }

  const handleFail = (reason: string) => {
    if (!failingId) return
    // TODO: in production PATCH /api/deliveries/:id/fail
    failDelivery(failingId, reason)
    setFailingId(null)
  }

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Sidebar — desktop only */}
      <aside className="hidden lg:flex flex-col w-60 bg-white border-r border-[#D6EAF5] fixed inset-y-0 left-0 z-20 shadow-[4px_0_24px_rgba(21,101,160,0.06)]">
        {/* Logo */}
        <div className="flex items-center px-5 py-4 border-b border-[#D6EAF5]">
          <img src="/logo.png" alt="Nexina" className="h-10" />
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          <button
            onClick={() => setTab('deliveries')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
              tab === 'deliveries'
                ? 'text-[#1565A0]'
                : 'text-muted hover:text-[#0D2137] hover:bg-[#F0F6FC]'
            }`}
            style={tab === 'deliveries' ? { background: '#EBF5FD', border: '1.5px solid #BAD6EE' } : {}}
          >
            <ListTodo size={16} />
            Mis Entregas
            {pendingCount > 0 && (
              <span className="ml-auto w-5 h-5 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {pendingCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setTab('add')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
              tab === 'add'
                ? 'text-[#1565A0]'
                : 'text-muted hover:text-[#0D2137] hover:bg-[#F0F6FC]'
            }`}
            style={tab === 'add' ? { background: '#EBF5FD', border: '1.5px solid #BAD6EE' } : {}}
          >
            <Plus size={16} />
            Nueva entrega
          </button>
        </nav>

        {/* User + logout */}
        <div className="p-4 border-t border-[#D6EAF5]">
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#0D2137] truncate">{user?.name}</p>
              <p className="text-xs text-muted">Chofer</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-red-50 hover:text-danger text-muted rounded-xl transition-colors shrink-0"
              title="Cerrar sesión"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-[#D6EAF5] px-4 lg:px-6 h-14 flex items-center gap-3">
          {/* Mobile logo */}
          <img src="/logo.png" alt="Nexina" className="h-7 lg:hidden" />
          <div className="flex-1 min-w-0 lg:hidden">
            <p className="font-display font-bold text-base text-[#0D2137] leading-tight truncate">
              {user?.name}
            </p>
          </div>
          {/* Desktop title */}
          <div className="hidden lg:block">
            <h1 className="font-display font-bold text-xl text-[#0D2137]">
              {tab === 'deliveries' ? 'Mis Entregas' : 'Nueva Entrega'}
            </h1>
          </div>
          {pendingCount > 0 && (
            <div className="flex items-center gap-1 px-2.5 py-1 bg-amber-100 border border-amber-300 rounded-full">
              <Bell size={12} className="text-amber-600" />
              <span className="text-xs font-bold text-amber-700">{pendingCount}</span>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="lg:hidden p-2 hover:bg-danger/10 hover:text-danger text-muted rounded-lg transition-colors"
          >
            <LogOut size={16} />
          </button>
        </header>

        {/* Tab content */}
        <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6 max-w-5xl w-full mx-auto">
          {tab === 'deliveries' && (
            <>
              {myDeliveries.length === 0 ? (
                <div className="card p-12 text-center mt-8">
                  <Package size={32} className="text-muted mx-auto mb-3" />
                  <p className="text-muted text-sm">No tenés entregas asignadas</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                  {myDeliveries.map((d) => (
                    <DeliveryCard
                      key={d.id}
                      delivery={d}
                      onConfirm={(id) => setConfirmingId(id)}
                      onFail={(id) => setFailingId(id)}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'add' && (
            <div className="card p-4 lg:p-6 max-w-lg">
              <h2 className="font-display font-bold text-xl text-[#0D2137] mb-5">
                Nueva entrega
              </h2>
              <AddDeliveryForm
                driverId={user?.id ?? ''}
                driverName={user?.name ?? ''}
                onSuccess={() => setTab('deliveries')}
              />
            </div>
          )}
        </main>
      </div>

      {/* Bottom navigation — mobile only */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-[#D6EAF5] flex z-20 shadow-[0_-4px_16px_rgba(99,102,241,0.08)]">
        <button
          onClick={() => setTab('deliveries')}
          className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-colors relative ${
            tab === 'deliveries' ? 'text-accent' : 'text-muted'
          }`}
        >
          <ListTodo size={20} />
          <span className="text-[11px] font-medium">Mis Entregas</span>
          {pendingCount > 0 && tab !== 'deliveries' && (
            <span className="absolute top-2 right-[calc(50%-8px)] w-4 h-4 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {pendingCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setTab('add')}
          className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-colors ${
            tab === 'add' ? 'text-accent' : 'text-muted'
          }`}
        >
          <Plus size={20} />
          <span className="text-[11px] font-medium">Agregar</span>
        </button>
      </nav>

      {/* Confirm delivery flow overlay */}
      {confirmingId && confirmingDelivery && (
        <ConfirmDeliveryFlow
          delivery={confirmingDelivery}
          onConfirm={handleConfirm}
          onClose={() => setConfirmingId(null)}
        />
      )}

      {/* Fail delivery modal */}
      {failingId && failingDelivery && (
        <FailDeliveryModal
          orderNumber={failingDelivery.orderNumber}
          onConfirm={handleFail}
          onClose={() => setFailingId(null)}
        />
      )}
    </div>
  )
}
