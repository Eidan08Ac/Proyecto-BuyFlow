"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

// ATRIBUTOS DE CALIDAD:
// Rendimiento: Estado global optimizado con Zustand
// Disponibilidad: Persistencia local para mantener carrito entre sesiones
// Escalabilidad: Store extensible para futuras funcionalidades

export interface CartItem {
  id: string
  productId: string
  variantId?: string
  name: string
  price: number
  image: string
  quantity: number
  maxQuantity: number
  brand: string
  category: string
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  setIsOpen: (open: boolean) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (newItem) => {
        const items = get().items
        const existingItem = items.find((item) => item.id === newItem.id)

        if (existingItem) {
          const newQuantity = existingItem.quantity + (newItem.quantity || 1)
          if (newQuantity <= existingItem.maxQuantity) {
            set({
              items: items.map((item) => (item.id === newItem.id ? { ...item, quantity: newQuantity } : item)),
            })
          }
        } else {
          set({
            items: [...items, { ...newItem, quantity: newItem.quantity || 1 }],
          })
        }
      },

      removeItem: (id) => {
        set({
          items: get().items.filter((item) => item.id !== id),
        })
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id)
          return
        }

        set({
          items: get().items.map((item) => {
            if (item.id === id) {
              return { ...item, quantity: Math.min(quantity, item.maxQuantity) }
            }
            return item
          }),
        })
      },

      clearCart: () => {
        set({ items: [] })
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },

      setIsOpen: (open) => {
        set({ isOpen: open })
      },
    }),
    {
      name: "buyflow-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
)
