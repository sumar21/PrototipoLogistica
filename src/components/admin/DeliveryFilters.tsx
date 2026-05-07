import { Search } from 'lucide-react'
import { DeliveryStatus } from '@/types/delivery'
import { cn } from '@/lib/utils'

export interface Filters {
  status: DeliveryStatus | 'all'
  driverId: string
  search: string
}

interface Props {
  filters: Filters
  onChange: (f: Filters) => void
}

const STATUS_TABS: { value: Filters['status']; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'in_progress', label: 'En camino' },
  { value: 'delivered', label: 'Entregados' },
  { value: 'failed', label: 'Fallidos' },
]

const DRIVERS = [
  { id: '', label: 'Todos los choferes' },
  { id: 'driver-1', label: 'Carlos Méndez' },
  { id: 'driver-2', label: 'Diego Ruiz' },
]

export function DeliveryFilters({ filters, onChange }: Props) {
  return (
    <div className="space-y-3">
      {/* Status tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
        {STATUS_TABS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onChange({ ...filters, status: value })}
            className={cn(
              'px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200',
              filters.status === value
                ? 'bg-accent text-white shadow-sm'
                : 'bg-surface text-muted border border-border hover:text-[#0D2137] hover:border-accent/40'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Search + driver filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Buscar por orden o cliente..."
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            className="input-base pl-9"
          />
        </div>
        <select
          value={filters.driverId}
          onChange={(e) => onChange({ ...filters, driverId: e.target.value })}
          className="input-base w-auto min-w-[160px]"
        >
          {DRIVERS.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
