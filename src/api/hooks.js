import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from './client'

const get = (url) => () => api.get(url).then((r) => r.data)

export const useRevenue = () => useQuery({ queryKey: ['revenue'], queryFn: get('/revenue') })
export const useUsers = () => useQuery({ queryKey: ['users'], queryFn: get('/users') })
export const useProducts = () => useQuery({ queryKey: ['products'], queryFn: get('/products') })
export const useOrders = () => useQuery({ queryKey: ['orders'], queryFn: get('/orders') })

// Create when there is no id, update when there is one
export function useSaveUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (user) =>
      (user.id ? api.put(`/users/${user.id}`, user) : api.post('/users', user)).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] }),
  })
}

// Optimistic delete: the row disappears instantly and is restored if the request fails
export function useDeleteUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => api.delete(`/users/${id}`),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ['users'] })
      const previous = qc.getQueryData(['users'])
      qc.setQueryData(['users'], (old = []) => old.filter((u) => u.id !== id))
      return { previous }
    },
    onError: (_e, _id, ctx) => qc.setQueryData(['users'], ctx.previous),
    onSettled: () => qc.invalidateQueries({ queryKey: ['users'] }),
  })
}
