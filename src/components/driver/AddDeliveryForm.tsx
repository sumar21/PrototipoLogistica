import { useState } from 'react'
import { useDeliveryStore } from '@/store/useDeliveryStore'
import { CheckCircle2 } from 'lucide-react'

interface Props {
  driverId: string
  driverName: string
  onSuccess: () => void
}

const EMPTY = {
  orderNumber: '',
  clientName: '',
  clientPhone: '',
  clientAddress: '',
  clientFloor: '',
  clientNotes: '',
}

export function AddDeliveryForm({ driverId, driverName, onSuccess }: Props) {
  const { addDelivery } = useDeliveryStore()
  const [form, setForm] = useState(EMPTY)
  const [saved, setSaved] = useState(false)

  const set = (field: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.orderNumber || !form.clientName || !form.clientAddress) return

    // TODO: in production POST /api/deliveries
    addDelivery({
      orderNumber: form.orderNumber.trim(),
      clientName: form.clientName.trim(),
      clientPhone: form.clientPhone.trim(),
      clientAddress: form.clientAddress.trim(),
      clientFloor: form.clientFloor.trim() || undefined,
      clientNotes: form.clientNotes.trim() || undefined,
      driverId,
      driverName,
    })

    setSaved(true)
    setForm(EMPTY)
    setTimeout(() => {
      setSaved(false)
      onSuccess()
    }, 1500)
  }

  if (saved) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-success/20 border-2 border-success flex items-center justify-center">
          <CheckCircle2 size={32} className="text-success" />
        </div>
        <p className="font-display font-bold text-xl text-[#0D2137]">¡Entrega registrada!</p>
        <p className="text-muted text-sm">Redirigiendo a tus entregas...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label-base">Número de orden *</label>
        <input
          type="text"
          placeholder="ORD-2024-XXX"
          value={form.orderNumber}
          onChange={set('orderNumber')}
          className="input-base font-mono"
          required
        />
      </div>
      <div>
        <label className="label-base">Nombre del cliente *</label>
        <input
          type="text"
          placeholder="Nombre completo"
          value={form.clientName}
          onChange={set('clientName')}
          className="input-base"
          required
        />
      </div>
      <div>
        <label className="label-base">Teléfono</label>
        <input
          type="tel"
          placeholder="+54 11 XXXX-XXXX"
          value={form.clientPhone}
          onChange={set('clientPhone')}
          className="input-base"
        />
      </div>
      <div>
        <label className="label-base">Dirección *</label>
        <input
          type="text"
          placeholder="Calle y número"
          value={form.clientAddress}
          onChange={set('clientAddress')}
          className="input-base"
          required
        />
      </div>
      <div>
        <label className="label-base">Piso / Depto</label>
        <input
          type="text"
          placeholder="Ej: Piso 3, Depto B"
          value={form.clientFloor}
          onChange={set('clientFloor')}
          className="input-base"
        />
      </div>
      <div>
        <label className="label-base">Notas de acceso</label>
        <textarea
          rows={2}
          placeholder="Ej: Timbre roto, llamar al llegar"
          value={form.clientNotes}
          onChange={set('clientNotes')}
          className="input-base resize-none"
        />
      </div>
      <button
        type="submit"
        className="btn-primary w-full py-3.5 text-base"
      >
        Registrar entrega
      </button>
    </form>
  )
}
