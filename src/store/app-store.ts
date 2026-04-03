import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Role = 'viewer' | 'admin'
export type Theme = 'light' | 'dark'

interface AppState {
  theme: Theme
  role: Role
  sidebarOpen: boolean
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  setRole: (role: Role) => void
  setSidebarOpen: (open: boolean) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'light',
      role: 'viewer',
      sidebarOpen: true,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setRole: (role) => set({ role }),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
    }),
    {
      name: 'zorvyn-app-store',
      partialize: (state) => ({
        theme: state.theme,
        role: state.role,
      }),
    }
  )
)
