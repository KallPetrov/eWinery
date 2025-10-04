import React, { createContext, useCallback, useContext, useMemo, useState, useEffect } from 'react'
import { toastService } from '../services/toastService';

export type Toast = {
  id: number
  title?: string
  message: string
  type?: 'success' | 'error' | 'info' | 'warning'
  durationMs?: number
}

type ToastContextType = {
  toasts: Toast[]
  show: (t: Omit<Toast, 'id'>) => void
  dismiss: (id: number) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const dismiss = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const show = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Math.floor(Math.random() * 1_000_000_000)
    const toast: Toast = { id, type: 'info', durationMs: 3500, ...t }
    setToasts(prev => [...prev, toast])
    if (toast.durationMs && toast.durationMs > 0) {
      window.setTimeout(() => dismiss(id), toast.durationMs)
    }
  }, [dismiss])

  const value = useMemo(() => ({ toasts, show, dismiss }), [toasts, show, dismiss])

  useEffect(() => {
    toastService.setShow(show);
  }, [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
