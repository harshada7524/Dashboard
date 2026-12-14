import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { userSchema } from '../../schemas/userSchema'
import Button from '../ui/Button'

const inputCls =
  'w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500'

function Field({ label, error, children }) {
  return (
    <label className='block text-sm'>
      <span className='mb-1 block font-medium'>{label}</span>
      {children}
      {error && <span className='mt-1 block text-xs text-red-600'>{error.message}</span>}
    </label>
  )
}

export default function UserForm({ user, onSubmit, onCancel, saving }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: user ?? { name: '', email: '', role: 'Viewer', status: 'Active' },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-4' noValidate>
      <Field label='Name' error={errors.name}>
        <input className={inputCls} {...register('name')} />
      </Field>
      <Field label='Email' error={errors.email}>
        <input type='email' className={inputCls} {...register('email')} />
      </Field>
      <div className='grid grid-cols-2 gap-3'>
        <Field label='Role' error={errors.role}>
          <select className={inputCls} {...register('role')}>
            {['Admin', 'Editor', 'Viewer'].map((r) => <option key={r}>{r}</option>)}
          </select>
        </Field>
        <Field label='Status' error={errors.status}>
          <select className={inputCls} {...register('status')}>
            {['Active', 'Inactive'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
      </div>
      <div className='flex justify-end gap-2 pt-2'>
        <Button type='button' variant='ghost' onClick={onCancel}>Cancel</Button>
        <Button type='submit' disabled={saving}>{saving ? 'Saving...' : 'Save user'}</Button>
      </div>
    </form>
  )
}
