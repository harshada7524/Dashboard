import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from './Button'

export default function Pagination({ page, totalPages, onChange }) {
  return (
    <div className='flex items-center justify-between border-t border-[var(--border)] px-4 py-3 text-sm'>
      <span className='text-[var(--muted)]'>Page {page} of {totalPages}</span>
      <div className='flex gap-2'>
        <Button variant='ghost' disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label='Previous page'>
          <ChevronLeft size={16} />
        </Button>
        <Button variant='ghost' disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label='Next page'>
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  )
}
