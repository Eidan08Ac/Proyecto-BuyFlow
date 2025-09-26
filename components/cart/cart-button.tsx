"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart } from "lucide-react"
import { useCartStore } from "@/lib/cart-store"

// ATRIBUTOS DE CALIDAD:
// Usabilidad: Botón prominente con contador visual de items
// Rendimiento: Componente optimizado que solo re-renderiza cuando cambia el carrito
// Compatibilidad: Funciona tanto en desktop como móvil

export function CartButton() {
  const { getTotalItems, setIsOpen } = useCartStore()
  const totalItems = getTotalItems()

  return (
    <Button variant="ghost" size="icon" className="relative" onClick={() => setIsOpen(true)}>
      <ShoppingCart className="h-5 w-5" />
      {totalItems > 0 && (
        <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
          {totalItems > 99 ? "99+" : totalItems}
        </Badge>
      )}
    </Button>
  )
}
