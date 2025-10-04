import React from 'react'
import { useToast } from '../../contexts/ToastContext'
import { CheckCircle, AlertTriangle, Info } from 'lucide-react'

export default function ToastViewport() {
  const { toasts, dismiss } = useToast()
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-[340px] max-w-[90vw]">
      {toasts.map(t => (
        <div key={t.id} className={`rounded-md border shadow ${
          t.type === 'error' ? 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-200'
          : t.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-200'
          : t.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-200'
          : 'bg-slate-50 border-slate-200 text-slate-800 dark:bg-slate-900/50 dark:border-slate-700 dark:text-slate-100'
        } p-3`}> 
          <div className="flex items-start gap-2">
            <div className="mt-0.5">
              {t.type === 'error' ? <AlertTriangle className="w-4 h-4"/> : t.type === 'success' ? <CheckCircle className="w-4 h-4"/> : <Info className="w-4 h-4"/>}
            </div>
            <div className="flex-1">
              {t.title && <div className="text-sm font-semibold">{t.title}</div>}
              <div className="text-sm">{t.message}</div>
            </div>
            <button onClick={() => dismiss(t.id)} className="text-xs opacity-70 hover:opacity-100">✕</button>
          </div>
        </div>
      ))}
    </div>
  )
}
