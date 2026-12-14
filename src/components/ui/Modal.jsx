import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function Modal({ open, title, onClose, children }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4' onClick={onClose}>
      <div
        role='dialog'
        aria-modal='true'
        aria-label={title}
        className='w-full max-w-md animate-pop rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='mb-4 flex items-center justify-between'>
          <h2 className='text-lg font-semibold'>{title}</h2>
          <button onClick={onClose} aria-label='Close dialog'>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
