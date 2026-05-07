import { useState, useRef } from 'react'
import SigCanvas from 'react-signature-canvas'
import { Delivery, DeliveryProof } from '@/types/delivery'
import { SignatureCanvas } from './SignatureCanvas'
import { PhotoCapture } from './PhotoCapture'
import { X, ChevronRight, CheckCircle2 } from 'lucide-react'

type Step = 1 | 2 | 3 | 'success'

interface Props {
  delivery: Delivery
  onConfirm: (id: string, proof: DeliveryProof) => void
  onClose: () => void
}

export function ConfirmDeliveryFlow({ delivery: d, onConfirm, onClose }: Props) {
  const [step, setStep] = useState<Step>(1)
  const [recipientName, setRecipientName] = useState('')
  const [notes, setNotes] = useState('')
  const [sigIsEmpty, setSigIsEmpty] = useState(true)
  // Captured BEFORE leaving step 2 — canvas unmounts on step change
  const [capturedSignature, setCapturedSignature] = useState<string>('')
  const [photos, setPhotos] = useState<string[]>([])
  const sigRef = useRef<SigCanvas>(null)

  const handleAdvanceFromSignature = () => {
    if (!sigRef.current || sigRef.current.isEmpty()) return
    setCapturedSignature(sigRef.current.toDataURL('image/png'))
    setStep(3)
  }

  const handleFinish = () => {
    if (!capturedSignature) return
    const proof: DeliveryProof = {
      confirmedAt: new Date().toISOString(),
      recipientName: recipientName.trim(),
      signature: capturedSignature,
      photos,
      notes: notes.trim() || undefined,
    }
    onConfirm(d.id, proof)
    setStep('success')
    setTimeout(onClose, 2200)
  }

  const STEP_LABELS = ['Destinatario', 'Firma', 'Fotos']

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-[#0D2137]/65 z-40 animate-fade-in" onClick={step === 'success' ? undefined : onClose} />

      {/* Sheet — mobile bottom sheet / desktop centered modal */}
      <div className="fixed inset-x-0 bottom-0 z-50 bg-surface rounded-t-3xl border-t border-border animate-slide-up flex flex-col max-h-[95vh] lg:inset-x-auto lg:left-1/2 lg:-translate-x-1/2 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-lg lg:rounded-3xl lg:border lg:max-h-[90vh]">
        {step === 'success' ? (
          <SuccessScreen />
        ) : (
          <>
            {/* Handle — mobile only */}
            <div className="flex justify-center pt-3 pb-1 shrink-0 lg:hidden">
              <div className="w-10 h-1 rounded-full bg-border" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border shrink-0">
              <div>
                <p className="text-xs text-muted">Confirmando entrega</p>
                <p className="font-mono font-bold text-accent">{d.orderNumber}</p>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-[#D6EAF5] rounded-lg transition-colors">
                <X size={18} className="text-muted" />
              </button>
            </div>

            {/* Step indicator */}
            <div className="flex items-center gap-0 px-5 py-3 shrink-0">
              {STEP_LABELS.map((label, i) => {
                const stepNum = (i + 1) as 1 | 2 | 3
                const active = step === stepNum
                const done = (step as number) > stepNum
                return (
                  <div key={label} className="flex items-center flex-1">
                    <div className="flex flex-col items-center gap-0.5">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-200 ${
                          done
                            ? 'bg-success border-success text-white'
                            : active
                            ? 'border-accent text-accent bg-accent/10'
                            : 'border-border text-muted'
                        }`}
                      >
                        {done ? '✓' : stepNum}
                      </div>
                      <span className={`text-[10px] ${active ? 'text-accent' : 'text-muted'}`}>{label}</span>
                    </div>
                    {i < 2 && (
                      <div
                        className={`flex-1 h-0.5 mx-1 mb-3 transition-colors duration-200 ${
                          done ? 'bg-success' : 'bg-border'
                        }`}
                      />
                    )}
                  </div>
                )
              })}
            </div>

            {/* Step content */}
            <div className="flex-1 overflow-y-auto px-5 pb-5">
              {step === 1 && (
                <div className="space-y-4 pt-2">
                  <div>
                    <label className="label-base">¿Quién recibió el paquete? *</label>
                    <input
                      type="text"
                      autoFocus
                      placeholder="Nombre completo"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="input-base text-base"
                    />
                  </div>
                  <div>
                    <label className="label-base">Observaciones (opcional)</label>
                    <textarea
                      rows={3}
                      placeholder="Ej: Lo dejé con el portero, firmó sin problema"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="input-base resize-none"
                    />
                  </div>
                  <button
                    disabled={!recipientName.trim()}
                    onClick={() => setStep(2)}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Siguiente
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 pt-2">
                  <SignatureCanvas
                    sigRef={sigRef}
                    onReady={(empty) => setSigIsEmpty(empty)}
                  />
                  <button
                    disabled={sigIsEmpty}
                    onClick={handleAdvanceFromSignature}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Siguiente
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4 pt-2">
                  <PhotoCapture photos={photos} onChange={setPhotos} />
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={handleFinish}
                      className="flex-1 btn-primary flex items-center justify-center gap-2 py-3.5"
                    >
                      <CheckCircle2 size={18} />
                      Confirmar entrega
                    </button>
                    {photos.length === 0 && (
                      <button
                        onClick={handleFinish}
                        className="btn-ghost py-3.5 px-4 text-sm"
                      >
                        Omitir fotos
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </>
  )
}

function SuccessScreen() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 gap-5 animate-fade-in">
      <div className="w-20 h-20 rounded-full bg-success/20 border-2 border-success flex items-center justify-center animate-bounce-check">
        <CheckCircle2 size={40} className="text-success" />
      </div>
      <div className="text-center">
        <h2 className="font-display font-bold text-3xl text-[#0D2137] mb-1">
          ¡Entrega confirmada!
        </h2>
        <p className="text-muted">La prueba fue guardada correctamente</p>
      </div>
    </div>
  )
}
