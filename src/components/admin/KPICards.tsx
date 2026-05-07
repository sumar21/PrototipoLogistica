import { Delivery } from '@/types/delivery'
import { Package, CheckCircle2, Clock, XCircle } from 'lucide-react'

interface Props {
  deliveries: Delivery[]
}

export function KPICards({ deliveries }: Props) {
  const total = deliveries.length
  const delivered = deliveries.filter((d) => d.status === 'delivered').length
  const pending = deliveries.filter((d) => d.status === 'pending' || d.status === 'in_progress').length
  const failed = deliveries.filter((d) => d.status === 'failed').length

  const cards = [
    {
      label: 'Total',
      value: total,
      icon: Package,
      color: 'text-[#1565A0]',
      bg: 'bg-[#D6EAF5]',
      shadow: '#BAD6EE',
    },
    {
      label: 'Entregados',
      value: delivered,
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bg: 'bg-emerald-100',
      shadow: '#6EE7B7',
    },
    {
      label: 'Pendientes',
      value: pending,
      icon: Clock,
      color: 'text-amber-600',
      bg: 'bg-amber-100',
      shadow: '#FDE68A',
    },
    {
      label: 'Fallidos',
      value: failed,
      icon: XCircle,
      color: 'text-red-500',
      bg: 'bg-red-100',
      shadow: '#FECACA',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map(({ label, value, icon: Icon, color, bg, shadow }) => (
        <div
          key={label}
          className="p-4 flex items-center gap-3"
          style={{
            background: '#FFFFFF',
            border: '2px solid #EDE9FE',
            borderRadius: '20px',
            boxShadow: `0 3px 0 ${shadow}, 0 6px 16px rgba(0,0,0,0.06)`,
          }}
        >
          <div className={`p-2.5 rounded-xl ${bg}`}>
            <Icon size={20} className={color} />
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-[#0D2137]">{value}</p>
            <p className="text-xs text-muted">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
