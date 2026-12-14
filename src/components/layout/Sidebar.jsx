import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Package, Users, ShoppingCart, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/inventory', label: 'Inventory', icon: Package },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/orders', label: 'Orders', icon: ShoppingCart },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className='fixed inset-0 z-30 bg-black/40 lg:hidden' onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-[var(--border)] bg-[var(--surface)] p-4 transition-transform lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className='mb-8 flex items-center justify-between'>
          <span className='text-xl font-bold text-brand-600'>Nova Admin</span>
          <button className='lg:hidden' onClick={onClose} aria-label='Close menu'>
            <X size={20} />
          </button>
        </div>
        <nav className='space-y-1'>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-600 text-white'
                    : 'text-[var(--muted)] hover:bg-black/5 dark:hover:bg-white/10'
                }`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}
