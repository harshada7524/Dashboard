import { useEffect, useState } from 'react'
import { useOrders } from '../api/hooks'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Pagination from '../components/ui/Pagination'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'

const PAGE_SIZE = 5
const tones = { Delivered: 'success', Pending: 'warning', Shipped: 'info', Cancelled: 'danger' }
const statuses = ['All', 'Pending', 'Shipped', 'Delivered', 'Cancelled']

export default function Orders() {
  const { data = [], isLoading, isError, refetch } = useOrders()
  const [status, setStatus] = useState('All')
  const [page, setPage] = useState(1)

  useEffect(() => setPage(1), [status])

  const rows = data.filter((o) => status === 'All' || o.status === status)
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  if (isError) return <ErrorState onRetry={refetch} />

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h1 className='text-2xl font-bold'>Order History</h1>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label='Filter by status'
          className='rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm'
        >
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <Card className='overflow-hidden p-0'>
        {isLoading ? (
          <TableSkeleton />
        ) : (
          <>
            <div className='overflow-x-auto'>
              <table className='w-full text-left text-sm'>
                <thead className='border-b border-[var(--border)] text-[var(--muted)]'>
                  <tr>
                    {['Order', 'Customer', 'Date', 'Total', 'Status'].map((h) => (
                      <th key={h} className='px-4 py-3 font-medium'>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visible.map((o) => (
                    <tr key={o.id} className='border-b border-[var(--border)] last:border-0'>
                      <td className='px-4 py-3 font-medium'>#{o.id}</td>
                      <td className='px-4 py-3'>{o.customer}</td>
                      <td className='px-4 py-3'>{o.date}</td>
                      <td className='px-4 py-3'>${o.total}</td>
                      <td className='px-4 py-3'><Badge tone={tones[o.status]}>{o.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={current} totalPages={totalPages} onChange={setPage} />
          </>
        )}
      </Card>
    </div>
  )
}
