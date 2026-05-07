import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Delivery, DeliveryProof } from '@/types/delivery'
import { generateId } from '@/lib/utils'

// SVG placeholder for signatures (displays as a hand-drawn line)
const MOCK_SIGNATURE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='150'%3E%3Crect width='400' height='150' fill='white'/%3E%3Cpath d='M30,110 C60,40 110,30 140,80 C160,115 190,25 230,75 C255,110 290,45 340,85 C360,100 380,80 390,70' stroke='%23111' stroke-width='3' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"

// SVG placeholder photos
const mkPhoto = (label: string, color: string) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect width='300' height='200' fill='${encodeURIComponent(color)}'/%3E%3Ctext x='150' y='108' text-anchor='middle' fill='%23ccc' font-family='sans-serif' font-size='13' font-weight='600'%3E${encodeURIComponent(label)}%3C/text%3E%3C/svg%3E`

const PHOTO_REMITO = mkPhoto('Foto del remito', '#2d3748')
const PHOTO_PAQUETE = mkPhoto('Foto del paquete', '#1a3a2a')
const PHOTO_PUERTA = mkPhoto('Foto en puerta', '#2a2a3d')

const today = new Date().toISOString().split('T')[0]
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

const MOCK_DELIVERIES: Delivery[] = [
  {
    id: 'del-001',
    orderNumber: 'ORD-2024-001',
    clientName: 'María García',
    clientPhone: '+54 11 4567-8901',
    clientAddress: 'Av. Corrientes 1234',
    clientFloor: 'Piso 3, Depto B',
    clientNotes: 'Timbre no funciona, llamar al celular al llegar',
    assignedDriverId: 'driver-1',
    assignedDriverName: 'Carlos Méndez',
    status: 'pending',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    scheduledDate: today,
  },
  {
    id: 'del-002',
    orderNumber: 'ORD-2024-002',
    clientName: 'Roberto Silva',
    clientPhone: '+54 11 5678-9012',
    clientAddress: 'Av. Santa Fe 567',
    clientFloor: 'Dept. A, 2° Piso',
    assignedDriverId: 'driver-1',
    assignedDriverName: 'Carlos Méndez',
    status: 'in_progress',
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    scheduledDate: today,
  },
  {
    id: 'del-003',
    orderNumber: 'ORD-2024-003',
    clientName: 'Ana López',
    clientPhone: '+54 11 6789-0123',
    clientAddress: 'Callao 890',
    assignedDriverId: 'driver-1',
    assignedDriverName: 'Carlos Méndez',
    status: 'delivered',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    scheduledDate: yesterday,
    deliveryProof: {
      confirmedAt: new Date(Date.now() - 86400000 * 2 + 14400000).toISOString(),
      recipientName: 'Ana López',
      signature: MOCK_SIGNATURE,
      photos: [PHOTO_REMITO, PHOTO_PAQUETE],
      notes: 'Entregado en mano, firmó conforme',
    },
  },
  {
    id: 'del-004',
    orderNumber: 'ORD-2024-004',
    clientName: 'Pedro Martínez',
    clientPhone: '+54 11 7890-1234',
    clientAddress: 'Rivadavia 2345',
    clientFloor: 'Local B',
    assignedDriverId: 'driver-1',
    assignedDriverName: 'Carlos Méndez',
    status: 'failed',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    scheduledDate: yesterday,
    failureReason: 'No había nadie: Intenté 3 veces en el horario acordado, no atendieron',
  },
  {
    id: 'del-005',
    orderNumber: 'ORD-2024-005',
    clientName: 'Laura Fernández',
    clientPhone: '+54 11 8901-2345',
    clientAddress: 'Av. Corrientes 4567',
    clientFloor: 'Piso 1, Depto A',
    clientNotes: 'Portero eléctrico: 101',
    assignedDriverId: 'driver-2',
    assignedDriverName: 'Diego Ruiz',
    status: 'pending',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    scheduledDate: today,
  },
  {
    id: 'del-006',
    orderNumber: 'ORD-2024-006',
    clientName: 'Carlos Rodríguez',
    clientPhone: '+54 11 9012-3456',
    clientAddress: 'Las Heras 789',
    assignedDriverId: 'driver-2',
    assignedDriverName: 'Diego Ruiz',
    status: 'in_progress',
    createdAt: new Date(Date.now() - 5400000).toISOString(),
    scheduledDate: today,
  },
  {
    id: 'del-007',
    orderNumber: 'ORD-2024-007',
    clientName: 'Sofía González',
    clientPhone: '+54 11 0123-4567',
    clientAddress: 'Thames 234, Palermo',
    clientFloor: 'PH',
    assignedDriverId: 'driver-2',
    assignedDriverName: 'Diego Ruiz',
    status: 'delivered',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    scheduledDate: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
    deliveryProof: {
      confirmedAt: new Date(Date.now() - 86400000 * 3 + 18000000).toISOString(),
      recipientName: 'Sofía González',
      signature: MOCK_SIGNATURE,
      photos: [PHOTO_REMITO, PHOTO_PAQUETE, PHOTO_PUERTA],
      notes: 'Sin novedad, recibió personalmente',
    },
  },
  {
    id: 'del-008',
    orderNumber: 'ORD-2024-008',
    clientName: 'Miguel Torres',
    clientPhone: '+54 11 1234-5678',
    clientAddress: 'Belgrano 1234',
    clientNotes: 'Edificio color beige, frente a la plaza',
    assignedDriverId: 'driver-2',
    assignedDriverName: 'Diego Ruiz',
    status: 'pending',
    createdAt: new Date().toISOString(),
    scheduledDate: today,
  },
]

interface DeliveryState {
  deliveries: Delivery[]
  addDelivery: (data: {
    orderNumber: string
    clientName: string
    clientPhone: string
    clientAddress: string
    clientFloor?: string
    clientNotes?: string
    driverId: string
    driverName: string
  }) => void
  startDelivery: (id: string) => void
  confirmDelivery: (id: string, proof: DeliveryProof) => void
  failDelivery: (id: string, reason: string) => void
}

export const useDeliveryStore = create<DeliveryState>()(
  persist(
    (set) => ({
      deliveries: MOCK_DELIVERIES,

      addDelivery: ({ orderNumber, clientName, clientPhone, clientAddress, clientFloor, clientNotes, driverId, driverName }) =>
        set((state) => ({
          deliveries: [
            ...state.deliveries,
            {
              id: `del-${generateId()}`,
              orderNumber,
              clientName,
              clientPhone,
              clientAddress,
              clientFloor,
              clientNotes,
              assignedDriverId: driverId,
              assignedDriverName: driverName,
              status: 'pending',
              createdAt: new Date().toISOString(),
              scheduledDate: new Date().toISOString().split('T')[0],
            },
          ],
        })),

      startDelivery: (id) =>
        set((state) => ({
          deliveries: state.deliveries.map((d) =>
            d.id === id ? { ...d, status: 'in_progress' } : d
          ),
        })),

      confirmDelivery: (id, proof) =>
        set((state) => ({
          deliveries: state.deliveries.map((d) =>
            d.id === id ? { ...d, status: 'delivered', deliveryProof: proof } : d
          ),
        })),

      failDelivery: (id, reason) =>
        set((state) => ({
          deliveries: state.deliveries.map((d) =>
            d.id === id ? { ...d, status: 'failed', failureReason: reason } : d
          ),
        })),
    }),
    {
      name: 'logitrack-deliveries',
      // TODO: replace with API calls on each action in production
    }
  )
)
