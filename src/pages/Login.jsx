import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

export default function Login() {
  const login = useAppStore((s) => s.login)
  const navigate = useNavigate()
  return (
    <div className='flex min-h-screen items-center justify-center p-4'>
      <Card className='w-full max-w-sm text-center'>
        <h1 className='mb-2 text-2xl font-bold'>Nova Admin</h1>
        <p className='mb-6 text-sm text-[var(--muted)]'>Sign in to view the dashboard</p>
        <Button
          className='w-full justify-center'
          onClick={() => { login({ id: 1, name: 'Demo Admin' }); navigate('/') }}
        >
          Sign in as Demo Admin
        </Button>
      </Card>
    </div>
  )
}
