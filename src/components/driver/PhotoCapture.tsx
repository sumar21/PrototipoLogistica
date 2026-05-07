import { useRef } from 'react'
import { Camera, X, Plus } from 'lucide-react'

const MAX_PHOTOS = 3

interface Props {
  photos: string[]
  onChange: (photos: string[]) => void
}

export function PhotoCapture({ photos, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string
      onChange([...photos, dataUrl])
    }
    reader.readAsDataURL(file)
    // Reset input so the same file can be re-selected
    e.target.value = ''
  }

  const removePhoto = (idx: number) => {
    onChange(photos.filter((_, i) => i !== idx))
  }

  return (
    <div className="space-y-4">
      {/* Thumbnails */}
      {photos.length > 0 && (
        <div className="flex gap-3 flex-wrap">
          {photos.map((src, i) => (
            <div key={i} className="relative w-24 h-20 rounded-xl overflow-hidden border border-border">
              <img src={src} alt={`Foto ${i + 1}`} className="w-full h-full object-cover" />
              <button
                onClick={() => removePhoto(i)}
                className="absolute top-1 right-1 p-0.5 bg-[#0D2137]/60 rounded-full hover:bg-danger/80 transition-colors"
              >
                <X size={12} className="text-white" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add photo button */}
      {photos.length < MAX_PHOTOS && (
        <>
          {/* Hidden file input — uses camera on mobile */}
          {/* TODO: in production, upload to object storage (S3/GCS) and store URL instead of base64 */}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleCapture}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex items-center justify-center gap-2 w-full py-4 border-2 border-dashed border-border rounded-xl text-muted hover:border-accent/50 hover:text-accent transition-all duration-200"
          >
            <Camera size={18} />
            <span className="font-medium">
              {photos.length === 0 ? 'Sacar foto' : 'Agregar otra foto'}
            </span>
            <span className="text-xs opacity-60">({photos.length}/{MAX_PHOTOS})</span>
          </button>
        </>
      )}

      {photos.length === 0 && (
        <p className="text-xs text-center text-muted">
          Podés agregar hasta {MAX_PHOTOS} fotos del paquete o remito
        </p>
      )}
    </div>
  )
}
