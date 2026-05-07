export type DeliveryStatus = 'pending' | 'in_progress' | 'delivered' | 'failed'

export interface DeliveryProof {
  confirmedAt: string
  recipientName: string
  signature: string        // base64 data URL from canvas
  photos: string[]         // array of base64 data URLs (max 3)
  notes?: string
}

export interface Delivery {
  id: string
  orderNumber: string

  // Client info
  clientName: string
  clientPhone: string
  clientAddress: string
  clientFloor?: string
  clientNotes?: string

  // Assignment
  assignedDriverId: string
  assignedDriverName: string

  // Status
  status: DeliveryStatus
  createdAt: string
  scheduledDate: string

  // Proof (filled on delivery confirmation)
  deliveryProof?: DeliveryProof

  // Failure reason
  failureReason?: string
}

export interface User {
  id: string
  name: string
  role: 'admin' | 'driver'
}

export const MOCK_USERS: User[] = [
  { id: 'admin-1', name: 'Admin', role: 'admin' },
  { id: 'driver-1', name: 'Carlos Méndez', role: 'driver' },
  { id: 'driver-2', name: 'Diego Ruiz', role: 'driver' },
]
