import { useState } from 'react'
import { Delivery } from '@/types/delivery'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { useDeliveryStore } from '@/store/useDeliveryStore'
import {
  ChevronDown,
  ChevronUp,
  Phone,
  MapPin,
  FileText,
  Play,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react'

interface Props {
  delivery: Delivery
  onConfirm: (id: string) => void
  onFail: (id: string) => void
}

export function DeliveryCard({ delivery: d, onConfirm, onFail }: Props) {
  const [expanded, setExpanded] = useState(false)
  const { startDelivery } = useDeliveryStore()

  const isPending = d.status === 'pending'
  const isInProgress = d.status === 'in_progress'
  const isDone = d.status === 'delivered' || d.status === 'failed'

  return (
    <div className={`card transition-all duration-200 overflow-hidden ${isInProgress ? 'border-amber-500/40' : ''}`}>
      {/* Main row */}
      <button
        className="w-full text-left px-4 pt-4 pb-3"
        onClick={() => setExpanded((e) => !e)}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            {/* Order number — BIG */}
            <p className="font-mono font-bold text-accent text-2xl leading-tight tracking-wide">
              {d.orderNumber}
            </p>
            <p className="text-[#0D2137] font-semibold text-base mt-0.5 truncate">{d.clientName}</p>
            <div className="flex items-start gap-1 mt-1">
              <MapPin size={13} className="text-muted shrink-0 mt-0.5" />
              <p className="text-muted text-sm leading-snug">
                {d.clientAddress}
                {d.clientFloor ? `, ${d.clientFloor}` : ''}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <StatusBadge status={d.status} />
            {expanded ? (
              <ChevronUp size={16} className="text-muted" />
            ) : (
              <ChevronDown size={16} className="text-muted" />
            )}
          </div>
        </div>
      </button>

      {/* Expanded details */}
      {expanded && (
        <div className="px-4 pb-3 border-t border-border pt-3 space-y-2 animate-fade-in">
          <a
            href={`tel:${d.clientPhone}`}
            className="flex items-center gap-2 text-sm text-accent hover:underline"
          >
            <Phone size={14} />
            {d.clientPhone}
          </a>
          {d.clientNotes && (
            <div className="flex items-start gap-2 text-sm">
              <FileText size={14} className="text-muted shrink-0 mt-0.5" />
              <p className="text-muted">{d.clientNotes}</p>
            </div>
          )}
          {d.status === 'failed' && d.failureReason && (
            <div className="flex items-start gap-2 p-2 bg-danger/10 rounded-lg border border-danger/20">
              <AlertTriangle size={14} className="text-danger shrink-0 mt-0.5" />
              <p className="text-sm text-danger/90">{d.failureReason}</p>
            </div>
          )}
          {d.status === 'delivered' && d.deliveryProof && (
            <p className="text-xs text-success">
              ✓ Entregado a {d.deliveryProof.recipientName}
            </p>
          )}
        </div>
      )}

      {/* Action buttons */}
      {!isDone && (
        <div className="px-4 pb-4 flex gap-2">
          {isPending && (
            <button
              onClick={() => startDelivery(d.id)}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#EBF5FD] border border-border text-[#0D2137] font-semibold text-sm hover:border-accent/50 transition-all active:scale-95"
            >
              <Play size={16} className="text-accent" />
              Iniciar entrega
            </button>
          )}
          {isInProgress && (
            <>
              <button
                onClick={() => onConfirm(d.id)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-success/20 border border-success/50 text-success font-bold text-sm hover:bg-success/30 transition-all active:scale-95"
              >
                <CheckCircle size={16} />
                Confirmar entrega
              </button>
              <button
                onClick={() => onFail(d.id)}
                className="flex items-center justify-center gap-2 px-3 py-3 rounded-xl bg-danger/10 border border-danger/30 text-danger font-semibold text-sm hover:bg-danger/20 transition-all active:scale-95"
              >
                <AlertTriangle size={16} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
