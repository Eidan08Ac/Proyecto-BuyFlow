"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession } from "next-auth/react"
import { cn } from "@/lib/utils"
import { User, ShoppingBag, Heart, Settings, CreditCard, MapPin, Bell, Star } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Navegación intuitiva con iconos y estados activos
// - Compatibilidad: Responsive design para diferentes tamaños de pantalla
// - Mantenibilidad: Estructura modular de navegación

const navigation = [
  { name: "Mi Perfil", href: "/dashboard", icon: User },
  { name: "Mis Pedidos", href: "/dashboard/orders", icon: ShoppingBag },
  { name: "Lista de Deseos", href: "/dashboard/wishlist", icon: Heart },
  { name: "Mis Reseñas", href: "/dashboard/reviews", icon: Star },
  { name: "Direcciones", href: "/dashboard/addresses", icon: MapPin },
  { name: "Métodos de Pago", href: "/dashboard/payment", icon: CreditCard },
  { name: "Notificaciones", href: "/dashboard/notifications", icon: Bell },
  { name: "Configuración", href: "/dashboard/settings", icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()

  return (
    <div className="w-64 bg-card border-r border-border">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold">{session?.user?.name}</h2>
            <p className="text-sm text-muted-foreground">Mi Cuenta</p>
          </div>
        </div>
      </div>

      <nav className="px-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
