const colors = {
  success: 'bg-emerald-500/15 text-emerald-600',
  warning: 'bg-amber-500/15 text-amber-600',
  danger: 'bg-red-500/15 text-red-600',
  info: 'bg-sky-500/15 text-sky-600',
}

export default function Badge({ children, tone = 'info' }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[tone]}`}>
      {children}
    </span>
  )
}
