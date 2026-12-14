import Skeleton from './Skeleton'

export default function TableSkeleton({ rows = 5 }) {
  return (
    <div className='space-y-3 p-4'>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className='h-10 w-full' />
      ))}
    </div>
  )
}
