import { DollarSign, ShoppingBag, Users } from 'lucide-react'
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { useRevenue, useUsers } from '../api/hooks'
import KpiCard from '../components/ui/KpiCard'
import Card from '../components/ui/Card'
import Skeleton from '../components/ui/Skeleton'
import ErrorState from '../components/ui/ErrorState'

const pct = (cur, prev) => (prev ? ((cur - prev) / prev) * 100 : 0)
const tooltipStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8 }

function ChartCard({ title, children }) {
  return (
    <Card>
      <h2 className='mb-4 text-lg font-semibold'>{title}</h2>
      <div className='h-72 w-full'>{children}</div>
    </Card>
  )
}

export default function Dashboard() {
  const rev = useRevenue()
  const users = useUsers()

  if (rev.isLoading || users.isLoading) {
    return (
      <div className='space-y-6'>
        <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          {[1, 2, 3].map((i) => <Skeleton key={i} className='h-32' />)}
        </div>
        <div className='grid gap-4 xl:grid-cols-2'>
          <Skeleton className='h-96' />
          <Skeleton className='h-96' />
        </div>
      </div>
    )
  }

  if (rev.isError || users.isError) {
    return (
      <ErrorState
        message='Failed to load dashboard data. Is the API running (npm run api)?'
        onRetry={() => { rev.refetch(); users.refetch() }}
      />
    )
  }

  const data = rev.data
  const last = data[data.length - 1]
  const prev = data[data.length - 2]
  const totalRevenue = data.reduce((sum, m) => sum + m.revenue, 0)
  const totalOrders = data.reduce((sum, m) => sum + m.orders, 0)

  return (
    <div className='space-y-6'>
      <h1 className='text-2xl font-bold'>Overview</h1>

      <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
        <KpiCard title='Total Revenue' prefix='$' value={totalRevenue} icon={DollarSign} change={pct(last.revenue, prev.revenue)} />
        <KpiCard title='Total Orders' value={totalOrders} icon={ShoppingBag} change={pct(last.orders, prev.orders)} />
        <KpiCard title='Active Users' value={users.data.filter((u) => u.status === 'Active').length} icon={Users} change={4.2} />
      </div>

      <div className='grid gap-4 xl:grid-cols-2'>
        <ChartCard title='Revenue Trend'>
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray='3 3' stroke='var(--border)' />
              <XAxis dataKey='month' stroke='var(--muted)' />
              <YAxis stroke='var(--muted)' />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type='monotone' dataKey='revenue' stroke='#6366f1' strokeWidth={3} dot={false} animationDuration={1200} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title='Sales (Orders) Trend'>
          <ResponsiveContainer>
            <AreaChart data={data}>
              <defs>
                <linearGradient id='ordersFill' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='5%' stopColor='#10b981' stopOpacity={0.5} />
                  <stop offset='95%' stopColor='#10b981' stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray='3 3' stroke='var(--border)' />
              <XAxis dataKey='month' stroke='var(--muted)' />
              <YAxis stroke='var(--muted)' />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type='monotone' dataKey='orders' stroke='#10b981' strokeWidth={3} fill='url(#ordersFill)' animationDuration={1200} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}
