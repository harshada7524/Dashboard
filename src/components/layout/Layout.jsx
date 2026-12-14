import { Suspense, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import Skeleton from '../ui/Skeleton'
import Toaster from '../ui/Toaster'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <div className='min-h-screen'>
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className='lg:pl-64'>
        <Header onMenu={() => setOpen(true)} />
        <main className='p-4 sm:p-6'>
          <Suspense fallback={<Skeleton className='h-64 w-full' />}>
            <div key={pathname} className='animate-fade-in'>
              <Outlet />
            </div>
          </Suspense>
        </main>
      </div>
      <Toaster />
    </div>
  )
}
