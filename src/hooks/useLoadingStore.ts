import { create } from 'zustand'

interface LoadingStore {
  isLoading: boolean
  setLoaded: () => void
}

export const useLoadingStore = create<LoadingStore>((set) => ({
  isLoading: true,
  setLoaded: () => set({ isLoading: false })
}))
