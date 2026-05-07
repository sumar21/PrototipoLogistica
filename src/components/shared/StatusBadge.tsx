import { DeliveryStatus } from '@/types/delivery'
import { cn } from '@/lib/utils'

const CONFIG: Record<DeliveryStatus, { label: string; classes: string }> = {
  pending: {
    label: 'Pendiente',
    classes: 'border-slate-300 text-slate-600 bg-slate-100',
  },
  in_progress: {
    label: 'En camino',
    classes: 'border-amber-300 text-amber-700 bg-amber-50',
  },
  delivered: {
    label: 'Entregado',
    classes: 'border-emerald-300 text-emerald-700 bg-emerald-50',
  },
  failed: {
    label: 'Fallido',
    classes: 'border-red-300 text-red-600 bg-red-50',
  },
}

interface Props {
  status: DeliveryStatus
  className?: string
}

export function StatusBadge({ status, className }: Props) {
  const { label, classes } = CONFIG[status]
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide',
        classes,
        className
      )}
    >
      {label}
    </span>
  )
}
