import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso)
  const today = new Date()
  const isToday =
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()

  const time = d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
  return isToday ? `Hoy ${time}` : `${formatDate(iso)} ${time}`
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 9).toUpperCase()
}

export function todayISO(): string {
  return new Date().toISOString().split('T')[0]
}
