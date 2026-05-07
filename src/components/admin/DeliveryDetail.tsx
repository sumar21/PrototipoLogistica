import { useState } from 'react'
import { Delivery } from '@/types/delivery'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { formatDate, formatDateTime } from '@/lib/utils'
import {
  X,
  Phone,
  MapPin,
  User,
  Truck,
  Calendar,
  ExternalLink,
  Camera,
  FileText,
  Clock,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

interface Props {
  delivery: Delivery
  onClose: () => void
}

export function DeliveryDetail({ delivery: d, onClose }: Props) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${d.clientAddress}${d.clientFloor ? ' ' + d.clientFloor : ''}, Buenos Aires`
  )}`

  const photos = d.deliveryProof?.photos ?? []

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0D2137]/60 z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 w-full md:w-[480px] bg-surface border-l border-border z-50 flex flex-col animate-slide-up md:animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
          <div>
            <p className="font-mono font-bold text-accent text-lg">{d.orderNumber}</p>
            <StatusBadge status={d.status} />
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#D6EAF5] rounded-lg transition-colors"
          >
            <X size={20} className="text-muted" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Client info */}
          <section>
            <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
              Datos del cliente
            </h3>
            <div className="space-y-2.5">
              <Row icon={User} label="Nombre" value={d.clientName} />
              <Row
                icon={Phone}
                label="Teléfono"
                value={
                  <a
                    href={`tel:${d.clientPhone}`}
                    className="text-accent hover:underline"
                  >
                    {d.clientPhone}
                  </a>
                }
              />
              <Row icon={MapPin} label="Dirección" value={d.clientAddress} />
              {d.clientFloor && <Row icon={MapPin} label="Piso/Depto" value={d.clientFloor} />}
              {d.clientNotes && (
                <Row icon={FileText} label="Notas" value={d.clientNotes} />
              )}
            </div>
          </section>

          {/* Assignment */}
          <section>
            <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
              Asignación
            </h3>
            <div className="space-y-2.5">
              <Row icon={Truck} label="Chofer" value={d.assignedDriverName} />
              <Row icon={Calendar} label="Fecha programada" value={formatDate(d.scheduledDate)} />
            </div>
          </section>

          {/* Google Maps */}
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full border border-border rounded-lg py-2.5 text-sm text-[#0D2137] hover:border-accent hover:text-accent transition-colors"
          >
            <ExternalLink size={14} />
            Ver en Google Maps
          </a>

          {/* Delivery proof */}
          {d.status === 'delivered' && d.deliveryProof && (
            <section>
              <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
                Prueba de entrega
              </h3>
              <div className="space-y-4">
                <Row
                  icon={Clock}
                  label="Confirmado"
                  value={formatDateTime(d.deliveryProof.confirmedAt)}
                />
                <Row
                  icon={User}
                  label="Recibió"
                  value={d.deliveryProof.recipientName}
                />
                {d.deliveryProof.notes && (
                  <Row
                    icon={FileText}
                    label="Observaciones"
                    value={d.deliveryProof.notes}
                  />
                )}

                {/* Signature */}
                <div>
                  <p className="label-base mb-2">Firma digital</p>
                  <div className="border border-border rounded-lg overflow-hidden bg-white">
                    <img
                      src={d.deliveryProof.signature}
                      alt="Firma del cliente"
                      className="w-full h-[120px] object-contain"
                    />
                  </div>
                </div>

                {/* Photos */}
                {photos.length > 0 && (
                  <div>
                    <p className="label-base mb-2">
                      Fotos adjuntas ({photos.length})
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      {photos.map((src, i) => (
                        <button
                          key={i}
                          onClick={() => setLightboxIdx(i)}
                          className="relative w-24 h-20 rounded-lg overflow-hidden border border-border hover:border-accent transition-colors group"
                        >
                          <img
                            src={src}
                            alt={`Foto ${i + 1}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-indigo-900/30 transition-opacity">
                            <Camera size={16} className="text-white" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Failure reason */}
          {d.status === 'failed' && d.failureReason && (
            <section>
              <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
                Motivo del fallo
              </h3>
              <div className="flex items-start gap-2 p-3 bg-danger/10 border border-danger/30 rounded-lg">
                <AlertTriangle size={16} className="text-danger shrink-0 mt-0.5" />
                <p className="text-sm text-[#0D2137]">{d.failureReason}</p>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[60] bg-[#0D2137]/80 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 hover:bg-[#D6EAF5] rounded-full"
            onClick={() => setLightboxIdx(null)}
          >
            <X size={24} className="text-white" />
          </button>
          {lightboxIdx > 0 && (
            <button
              className="absolute left-4 p-2 hover:bg-[#D6EAF5] rounded-full"
              onClick={(e) => { e.stopPropagation(); setLightboxIdx((i) => i! - 1) }}
            >
              <ChevronLeft size={24} className="text-white" />
            </button>
          )}
          <img
            src={photos[lightboxIdx]}
            alt={`Foto ${lightboxIdx + 1}`}
            className="max-w-full max-h-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          {lightboxIdx < photos.length - 1 && (
            <button
              className="absolute right-4 p-2 hover:bg-[#D6EAF5] rounded-full"
              onClick={(e) => { e.stopPropagation(); setLightboxIdx((i) => i! + 1) }}
            >
              <ChevronRight size={24} className="text-white" />
            </button>
          )}
          <p className="absolute bottom-4 text-white/60 text-sm">
            {lightboxIdx + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  )
}

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={15} className="text-muted shrink-0 mt-0.5" />
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <div className="text-sm text-[#0D2137] break-words">{value}</div>
      </div>
    </div>
  )
}
