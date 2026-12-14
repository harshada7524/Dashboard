import { TrendingUp, TrendingDown } from 'lucide-react'
import Card from './Card'
import useCountUp from '../../hooks/useCountUp'

/**
 * KpiCard: an animated metric tile.
 * @param {string} title   Label shown above the number
 * @param {number} value   Final value; the number counts up to it
 * @param {string} prefix  Optional prefix such as '$'
 * @param {Component} icon A lucide-react icon component
 * @param {number} change  Percent change vs last month (negative shows red)
 */
export default function KpiCard({ title, value, prefix = '', icon: Icon, change = 0 }) {
  const animated = useCountUp(value)
  const up = change >= 0
  return (
    <Card className='transition hover:-translate-y-0.5 hover:shadow-md'>
      <div className='flex items-start justify-between'>
        <div>
          <p className='text-sm text-[var(--muted)]'>{title}</p>
          <p className='mt-1 text-3xl font-bold'>
            {prefix}{Math.round(animated).toLocaleString()}
          </p>
        </div>
        <div className='rounded-lg bg-brand-500/15 p-2 text-brand-600'>
          <Icon size={22} />
        </div>
      </div>
      <p className={`mt-3 flex items-center gap-1 text-sm ${up ? 'text-emerald-600' : 'text-red-600'}`}>
        {up ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        {Math.abs(change).toFixed(1)}% vs last month
      </p>
    </Card>
  )
}
