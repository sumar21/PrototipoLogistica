import { Delivery } from '@/types/delivery'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { formatDate } from '@/lib/utils'
import { ChevronRight, User, MapPin } from 'lucide-react'

interface Props {
  deliveries: Delivery[]
  onSelect: (d: Delivery) => void
}

export function DeliveryTable({ deliveries, onSelect }: Props) {
  if (deliveries.length === 0) {
    return (
      <div className="card p-12 text-center">
        <p className="text-muted text-sm">No hay entregas que coincidan con los filtros</p>
      </div>
    )
  }

  return (
    <div className="card overflow-hidden">
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-4 py-3 text-muted font-medium text-xs uppercase tracking-wider">Orden</th>
              <th className="text-left px-4 py-3 text-muted font-medium text-xs uppercase tracking-wider">Cliente</th>
              <th className="text-left px-4 py-3 text-muted font-medium text-xs uppercase tracking-wider">Chofer</th>
              <th className="text-left px-4 py-3 text-muted font-medium text-xs uppercase tracking-wider">Fecha</th>
              <th className="text-left px-4 py-3 text-muted font-medium text-xs uppercase tracking-wider">Estado</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {deliveries.map((d, i) => (
              <tr
                key={d.id}
                onClick={() => onSelect(d)}
                className={`border-b border-border hover:bg-[#EBF5FD] cursor-pointer transition-colors duration-150 ${
                  i === deliveries.length - 1 ? 'border-0' : ''
                }`}
              >
                <td className="px-4 py-3">
                  <span className="font-mono font-medium text-accent">{d.orderNumber}</span>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-[#0D2137]">{d.clientName}</p>
                  <p className="text-muted text-xs truncate max-w-[200px]">{d.clientAddress}</p>
                </td>
                <td className="px-4 py-3 text-[#0D2137]">{d.assignedDriverName}</td>
                <td className="px-4 py-3 text-muted">{formatDate(d.scheduledDate)}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={d.status} />
                </td>
                <td className="px-4 py-3 text-muted">
                  <ChevronRight size={16} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden divide-y divide-border">
        {deliveries.map((d) => (
          <button
            key={d.id}
            onClick={() => onSelect(d)}
            className="w-full text-left px-4 py-4 hover:bg-[#EBF5FD] transition-colors duration-150 flex items-start justify-between gap-3"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono font-bold text-accent">{d.orderNumber}</span>
                <StatusBadge status={d.status} />
              </div>
              <div className="flex items-center gap-1 text-sm text-[#0D2137] mb-0.5">
                <User size={12} className="text-muted shrink-0" />
                <span className="truncate">{d.clientName}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted">
                <MapPin size={11} className="shrink-0" />
                <span className="truncate">{d.clientAddress}</span>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted shrink-0 mt-1" />
          </button>
        ))}
      </div>
    </div>
  )
}
