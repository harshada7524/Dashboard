import { useEffect, useMemo, useState } from 'react'
import { Search, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'
import { useProducts } from '../api/hooks'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Pagination from '../components/ui/Pagination'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import useDebounce from '../hooks/useDebounce'

const PAGE_SIZE = 5
const columns = [
  { key: 'name', label: 'Product' },
  { key: 'category', label: 'Category' },
  { key: 'price', label: 'Price' },
  { key: 'stock', label: 'Stock' },
]

function stockBadge(stock) {
  if (stock === 0) return <Badge tone='danger'>Out of stock</Badge>
  if (stock < 20) return <Badge tone='warning'>Low stock</Badge>
  return <Badge tone='success'>In stock</Badge>
}

export default function Inventory() {
  const { data = [], isLoading, isError, refetch } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState({ key: 'name', dir: 'asc' })
  const [page, setPage] = useState(1)
  const debounced = useDebounce(search)

  useEffect(() => setPage(1), [debounced, category])

  const categories = useMemo(() => ['All', ...new Set(data.map((p) => p.category))], [data])

  const rows = useMemo(() => {
    const q = debounced.trim().toLowerCase()
    const list = data.filter(
      (p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(q)
    )
    return list.sort((a, b) => {
      const x = a[sort.key]
      const y = b[sort.key]
      const cmp = typeof x === 'number' ? x - y : String(x).localeCompare(String(y))
      return sort.dir === 'asc' ? cmp : -cmp
    })
  }, [data, debounced, category, sort])

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const toggleSort = (key) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }))

  const sortIcon = (key) => {
    if (sort.key !== key) return <ArrowUpDown size={14} />
    return sort.dir === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />
  }

  if (isError) return <ErrorState onRetry={refetch} />

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h1 className='text-2xl font-bold'>Inventory</h1>
        <span className='text-sm text-[var(--muted)]'>{rows.length} products</span>
      </div>

      <div className='flex flex-col gap-3 sm:flex-row'>
        <div className='relative flex-1'>
          <Search size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]' />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder='Search products...'
            className='w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-brand-500'
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label='Filter by category'
          className='rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500'
        >
          {categories.map((c) => <option key={c}>{c}</option>)}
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
                    {columns.map(({ key, label }) => (
                      <th key={key} className='px-4 py-3 font-medium'>
                        <button onClick={() => toggleSort(key)} className='flex items-center gap-1 hover:text-[var(--text)]'>
                          {label} {sortIcon(key)}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visible.map((p) => (
                    <tr key={p.id} className='border-b border-[var(--border)] last:border-0 hover:bg-black/5 dark:hover:bg-white/5'>
                      <td className='px-4 py-3 font-medium'>{p.name}</td>
                      <td className='px-4 py-3'>{p.category}</td>
                      <td className='px-4 py-3'>${p.price}</td>
                      <td className='px-4 py-3'>{p.stock} {stockBadge(p.stock)}</td>
                    </tr>
                  ))}
                  {visible.length === 0 && (
                    <tr>
                      <td colSpan={4} className='px-4 py-8 text-center text-[var(--muted)]'>
                        No products match your search.
                      </td>
                    </tr>
                  )}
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
