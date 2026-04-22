import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  category: string
  subcategory?: string
  rating: number
  reviews: number
  description: string
  inStock: boolean
  colors?: string[]
  sizes?: string[]
  tags?: string[]
}

export interface CartItem extends Product {
  quantity: number
  selectedColor?: string
  selectedSize?: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  phone?: string
  addresses: Address[]
  preferences: string[]
}

export interface Address {
  id: string
  name: string
  street: string
  city: string
  state: string
  zip: string
  country: string
  isDefault: boolean
}

export interface Order {
  id: string
  date: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  items: CartItem[]
  total: number
  address: Address
}

interface StoreState {
  // Cart
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartCount: () => number

  // Wishlist
  wishlist: Product[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean

  // User
  user: User | null
  setUser: (user: User | null) => void
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void

  // Orders
  orders: Order[]
  addOrder: (order: Order) => void

  // Search
  searchQuery: string
  setSearchQuery: (query: string) => void
  searchHistory: string[]
  addToSearchHistory: (query: string) => void

  // UI
  isChatOpen: boolean
  setChatOpen: (open: boolean) => void
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Cart
      cart: [],
      addToCart: (product, quantity = 1, color, size) => {
        const { cart } = get()
        const existingItem = cart.find(item => item.id === product.id)
        
        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          })
        } else {
          set({
            cart: [...cart, { ...product, quantity, selectedColor: color, selectedSize: size }],
          })
        }
      },
      removeFromCart: (productId) => {
        set({ cart: get().cart.filter(item => item.id !== productId) })
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId)
          return
        }
        set({
          cart: get().cart.map(item =>
            item.id === productId ? { ...item, quantity } : item
          ),
        })
      },
      clearCart: () => set({ cart: [] }),
      getCartTotal: () => {
        return get().cart.reduce((total, item) => total + item.price * item.quantity, 0)
      },
      getCartCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0)
      },

      // Wishlist
      wishlist: [],
      addToWishlist: (product) => {
        const { wishlist } = get()
        if (!wishlist.find(item => item.id === product.id)) {
          set({ wishlist: [...wishlist, product] })
        }
      },
      removeFromWishlist: (productId) => {
        set({ wishlist: get().wishlist.filter(item => item.id !== productId) })
      },
      isInWishlist: (productId) => {
        return get().wishlist.some(item => item.id === productId)
      },

      // User
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      login: async (email, password) => {
        // Mock login - in production, this would call an API
        if (email && password) {
          const mockUser: User = {
            id: '1',
            name: 'Sarah Johnson',
            email: email,
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
            phone: '+1 234 567 8900',
            addresses: [
              {
                id: '1',
                name: 'Home',
                street: '123 Fashion Street',
                city: 'New York',
                state: 'NY',
                zip: '10001',
                country: 'United States',
                isDefault: true,
              },
            ],
            preferences: ['Minimal', 'Luxury', 'Western'],
          }
          set({ user: mockUser, isAuthenticated: true })
          return true
        }
        return false
      },
      logout: () => set({ user: null, isAuthenticated: false }),

      // Orders
      orders: [],
      addOrder: (order) => set({ orders: [order, ...get().orders] }),

      // Search
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      searchHistory: [],
      addToSearchHistory: (query) => {
        const { searchHistory } = get()
        const filtered = searchHistory.filter(q => q !== query)
        set({ searchHistory: [query, ...filtered].slice(0, 10) })
      },

      // UI
      isChatOpen: false,
      setChatOpen: (open) => set({ isChatOpen: open }),
    }),
    {
      name: 'veloura-store',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        orders: state.orders,
        searchHistory: state.searchHistory,
      }),
    }
  )
)
