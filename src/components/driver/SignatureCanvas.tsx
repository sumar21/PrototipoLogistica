import { useRef, useState, useEffect } from 'react'
import SigCanvas from 'react-signature-canvas'
import { Trash2 } from 'lucide-react'

interface Props {
  onReady: (isEmpty: boolean) => void
  sigRef: React.RefObject<SigCanvas>
}

export function SignatureCanvas({ onReady, sigRef }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [canvasWidth, setCanvasWidth] = useState(300)
  const [isEmpty, setIsEmpty] = useState(true)

  useEffect(() => {
    if (containerRef.current) {
      setCanvasWidth(containerRef.current.clientWidth)
    }
  }, [])

  const handleEnd = () => {
    const empty = sigRef.current?.isEmpty() ?? true
    setIsEmpty(empty)
    onReady(empty)
  }

  const handleClear = () => {
    sigRef.current?.clear()
    setIsEmpty(true)
    onReady(true)
  }

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        className={`rounded-xl overflow-hidden border-2 transition-colors duration-200 ${
          isEmpty ? 'border-dashed border-accent/60' : 'border-accent/30'
        }`}
        style={{ background: 'white' }}
      >
        <SigCanvas
          ref={sigRef}
          penColor="#111111"
          onEnd={handleEnd}
          canvasProps={{
            width: canvasWidth,
            height: 220,
            style: { display: 'block', touchAction: 'none' },
          }}
        />
      </div>

      {isEmpty && (
        <p className="text-center text-sm text-muted">
          Pedile al cliente que firme acá
        </p>
      )}

      <button
        type="button"
        onClick={handleClear}
        disabled={isEmpty}
        className="flex items-center gap-2 text-sm text-muted hover:text-danger transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Trash2 size={14} />
        Borrar firma
      </button>
    </div>
  )
}
