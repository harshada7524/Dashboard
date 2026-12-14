import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAppStore = create(
  persist(
    (set) => ({
      // theme
      theme: window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light',
      toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),

      // auth
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),

      // notifications
      notifications: [],
      notify: (message, type = 'success') =>
        set((s) => ({ notifications: [...s.notifications, { id: Date.now(), message, type }] })),
      dismiss: (id) => set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),
    }),
    {
      name: 'nova-app-store',
      partialize: (s) => ({ theme: s.theme, user: s.user }),
    }
  )
)
