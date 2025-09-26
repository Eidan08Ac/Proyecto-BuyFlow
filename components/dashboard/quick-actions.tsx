import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Search, Heart, Package } from "lucide-react"
import Link from "next/link"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Acciones rápidas para funciones comunes
// - Mantenibilidad: Componente modular y reutilizable
// - Compatibilidad: Botones accesibles y responsive

export function QuickActions() {
  const actions = [
    {
      title: "Buscar Productos",
      href: "/productos",
      icon: Search,
      variant: "default" as const,
    },
    {
      title: "Ver Carrito",
      href: "/checkout",
      icon: ShoppingCart,
      variant: "outline" as const,
    },
    {
      title: "Lista de Deseos",
      href: "/dashboard/wishlist",
      icon: Heart,
      variant: "outline" as const,
    },
    {
      title: "Mis Pedidos",
      href: "/dashboard/orders",
      icon: Package,
      variant: "outline" as const,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Acciones Rápidas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {actions.map((action) => (
            <Button key={action.title} variant={action.variant} className="w-full justify-start" asChild>
              <Link href={action.href}>
                <action.icon className="h-4 w-4 mr-2" />
                {action.title}
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
