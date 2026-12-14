import { Menu, Moon, Sun, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../../store/useAppStore'

export default function Header({ onMenu }) {
  const { theme, toggleTheme, user, logout } = useAppStore()
  const navigate = useNavigate()

  return (
    <header className='sticky top-0 z-20 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3'>
      <button className='lg:hidden' onClick={onMenu} aria-label='Open menu'>
        <Menu size={22} />
      </button>
      <div className='ml-auto flex items-center gap-3'>
        <span className='hidden text-sm text-[var(--muted)] sm:block'>{user?.name}</span>
        <button
          onClick={toggleTheme}
          aria-label='Toggle theme'
          className='rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/10'
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          onClick={() => { logout(); navigate('/login') }}
          aria-label='Log out'
          className='rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/10'
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  )
}
