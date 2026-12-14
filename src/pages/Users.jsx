import { useState } from 'react'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { useUsers, useSaveUser, useDeleteUser } from '../api/hooks'
import { useAppStore } from '../store/useAppStore'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import UserForm from '../components/users/UserForm'

export default function Users() {
  const { data = [], isLoading, isError, refetch } = useUsers()
  const save = useSaveUser()
  const remove = useDeleteUser()
  const notify = useAppStore((s) => s.notify)

  const [editing, setEditing] = useState(null) // null | 'new' | a user object
  const [deleting, setDeleting] = useState(null)

  const handleSave = (values) => {
    const isNew = editing === 'new'
    save.mutate(isNew ? values : { ...editing, ...values }, {
      onSuccess: () => {
        notify(isNew ? 'User added' : 'User updated')
        setEditing(null)
      },
      onError: (e) => notify(e.message, 'error'),
    })
  }

  const confirmDelete = () => {
    remove.mutate(deleting.id, {
      onSuccess: () => notify('User deleted'),
      onError: (e) => notify(e.message, 'error'),
    })
    setDeleting(null)
  }

  if (isError) return <ErrorState onRetry={refetch} />

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h1 className='text-2xl font-bold'>User Management</h1>
        <Button onClick={() => setEditing('new')}>
          <Plus size={16} /> Add user
        </Button>
      </div>

      <Card className='overflow-hidden p-0'>
        {isLoading ? (
          <TableSkeleton />
        ) : (
          <div className='overflow-x-auto'>
            <table className='w-full text-left text-sm'>
              <thead className='border-b border-[var(--border)] text-[var(--muted)]'>
                <tr>
                  {['Name', 'Email', 'Role', 'Status', ''].map((h, i) => (
                    <th key={i} className='px-4 py-3 font-medium'>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((u) => (
                  <tr key={u.id} className='border-b border-[var(--border)] last:border-0'>
                    <td className='px-4 py-3 font-medium'>{u.name}</td>
                    <td className='px-4 py-3'>{u.email}</td>
                    <td className='px-4 py-3'>{u.role}</td>
                    <td className='px-4 py-3'>
                      <Badge tone={u.status === 'Active' ? 'success' : 'warning'}>{u.status}</Badge>
                    </td>
                    <td className='px-4 py-3'>
                      <div className='flex justify-end gap-1'>
                        <button onClick={() => setEditing(u)} aria-label={`Edit ${u.name}`} className='rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/10'>
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => setDeleting(u)} aria-label={`Delete ${u.name}`} className='rounded-lg p-2 text-red-600 hover:bg-red-500/10'>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={!!editing} title={editing === 'new' ? 'Add user' : 'Edit user'} onClose={() => setEditing(null)}>
        {editing && (
          <UserForm
            key={editing === 'new' ? 'new' : editing.id}
            user={editing === 'new' ? null : editing}
            onSubmit={handleSave}
            onCancel={() => setEditing(null)}
            saving={save.isPending}
          />
        )}
      </Modal>

      <Modal open={!!deleting} title='Delete user' onClose={() => setDeleting(null)}>
        <p className='mb-5 text-sm text-[var(--muted)]'>
          Are you sure you want to delete <strong className='text-[var(--text)]'>{deleting?.name}</strong>? This cannot be undone.
        </p>
        <div className='flex justify-end gap-2'>
          <Button variant='ghost' onClick={() => setDeleting(null)}>Cancel</Button>
          <Button variant='danger' onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  )
}
