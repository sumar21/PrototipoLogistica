import { useState } from 'react'
import { X, AlertTriangle } from 'lucide-react'

const REASONS = [
  'No había nadie',
  'Dirección incorrecta',
  'Cliente rechazó el paquete',
  'Paquete dañado',
  'Otro',
]

interface Props {
  orderNumber: string
  onConfirm: (reason: string) => void
  onClose: () => void
}

export function FailDeliveryModal({ orderNumber, onConfirm, onClose }: Props) {
  const [reason, setReason] = useState(REASONS[0])
  const [detail, setDetail] = useState('')

  const handleSubmit = () => {
    const full = detail.trim() ? `${reason}: ${detail.trim()}` : reason
    onConfirm(full)
    onClose()
  }

  return (
    <>
      <div className="fixed inset-0 bg-[#0D2137]/60 z-40 animate-fade-in" onClick={onClose} />
      <div className="fixed inset-x-0 bottom-0 z-50 bg-surface rounded-t-3xl border-t border-border animate-slide-up p-5 space-y-4 lg:inset-x-auto lg:left-1/2 lg:-translate-x-1/2 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-md lg:rounded-3xl lg:border">
        <div className="flex justify-center lg:hidden">
          <div className="w-10 h-1 rounded-full bg-border" />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle size={18} className="text-danger" />
            <div>
              <p className="font-semibold text-[#0D2137]">Reportar problema</p>
              <p className="text-xs font-mono text-accent">{orderNumber}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-[#D6EAF5] rounded-lg">
            <X size={18} className="text-muted" />
          </button>
        </div>

        <div>
          <label className="label-base">Motivo</label>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="input-base"
          >
            {REASONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-base">Detalle (opcional)</label>
          <textarea
            rows={2}
            placeholder="Información adicional..."
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            className="input-base resize-none"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-danger/20 border border-danger/40 text-danger font-bold hover:bg-danger/30 transition-all active:scale-95"
        >
          <AlertTriangle size={16} />
          Confirmar problema
        </button>
      </div>
    </>
  )
}
