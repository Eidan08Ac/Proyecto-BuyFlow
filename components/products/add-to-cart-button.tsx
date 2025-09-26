"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Check } from "lucide-react"
import { useCartStore } from "@/lib/cart-store"
import type { CartItem } from "@/lib/cart-store"

// ATRIBUTOS DE CALIDAD:
// Usabilidad: Feedback visual inmediato al agregar productos
// Rendimiento: Operaciones optimizadas del carrito
// Seguridad: Validación de stock y límites

interface AddToCartButtonProps {
  product: {
    id: string
    name: string
    price: number
    image: string
    brand: string
    category: string
    inStock: boolean
    stockQuantity: number
  }
  variant?: {
    id: string
    name: string
    price: number
  }
  quantity?: number
  className?: string
  size?: "sm" | "default" | "lg"
  disabled?: boolean
}

export function AddToCartButton({
  product,
  variant,
  quantity = 1,
  className,
  size = "default",
  disabled = false,
}: AddToCartButtonProps) {
  const { addItem, setIsOpen } = useCartStore()
  const [isAdding, setIsAdding] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  const handleAddToCart = async () => {
    if (!product.inStock || disabled) return

    setIsAdding(true)

    const cartItem: Omit<CartItem, "quantity"> & { quantity?: number } = {
      id: variant ? `${product.id}-${variant.id}` : product.id,
      productId: product.id,
      variantId: variant?.id,
      name: variant ? `${product.name} - ${variant.name}` : product.name,
      price: variant?.price || product.price,
      image: product.image,
      maxQuantity: product.stockQuantity,
      brand: product.brand,
      category: product.category,
      quantity,
    }

    // Simular delay para UX
    await new Promise((resolve) => setTimeout(resolve, 300))

    addItem(cartItem)
    setIsAdding(false)
    setJustAdded(true)

    // Mostrar feedback por 2 segundos
    setTimeout(() => {
      setJustAdded(false)
    }, 2000)

    // Abrir carrito automáticamente
    setTimeout(() => {
      setIsOpen(true)
    }, 500)
  }

  if (!product.inStock) {
    return (
      <Button disabled size={size} className={className}>
        Agotado
      </Button>
    )
  }

  if (justAdded) {
    return (
      <Button disabled size={size} className={className} variant="secondary">
        <Check className="h-4 w-4 mr-2" />
        Agregado
      </Button>
    )
  }

  return (
    <Button onClick={handleAddToCart} disabled={isAdding || disabled} size={size} className={className}>
      <ShoppingCart className="h-4 w-4 mr-2" />
      {isAdding ? "Agregando..." : "Agregar al Carrito"}
    </Button>
  )
}
