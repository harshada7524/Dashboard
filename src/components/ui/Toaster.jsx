import { useEffect } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'

function Toast({ item, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(() => onDismiss(item.id), 3500)
    return () => clearTimeout(t)
  }, [item.id, onDismiss])

  const ok = item.type !== 'error'
  return (
    <div className='flex animate-slide-in items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm shadow-lg'>
      {ok ? <CheckCircle2 size={18} className='text-emerald-600' /> : <AlertCircle size={18} className='text-red-600' />}
      {item.message}
    </div>
  )
}

export default function Toaster() {
  const notifications = useAppStore((s) => s.notifications)
  const dismiss = useAppStore((s) => s.dismiss)
  return (
    <div className='fixed bottom-4 right-4 z-[60] space-y-2' aria-live='polite'>
      {notifications.map((n) => (
        <Toast key={n.id} item={n} onDismiss={dismiss} />
      ))}
    </div>
  )
}
