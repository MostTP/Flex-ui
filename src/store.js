import { create } from 'zustand'

export const useStore = create((set, get) => ({
  // Auth state
  user: null,
  isAuthenticated: false,
  token: null,

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setToken: (token) => set({ token }),
  logout: () => set({ user: null, isAuthenticated: false, token: null }),

  // Listings cache
  listings: [],
  featuredListings: [],
  setListings: (listings) => set({ listings }),
  setFeaturedListings: (featuredListings) => set({ featuredListings }),

  // UI state
  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),

  // Notifications
  notifications: [],
  addNotification: (notification) => set((state) => ({
    notifications: [...state.notifications, { ...notification, id: Date.now() }]
  })),
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter((n) => n.id !== id)
  })),
}))