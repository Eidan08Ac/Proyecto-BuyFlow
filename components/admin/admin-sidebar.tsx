"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Package, Users, ShoppingCart, BarChart3, Settings, Store } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Navegación intuitiva con iconos y estados activos
// - Compatibilidad: Responsive design para diferentes tamaños de pantalla
// - Mantenibilidad: Estructura modular de navegación

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Productos", href: "/admin/productos", icon: Package },
  { name: "Usuarios", href: "/admin/usuarios", icon: Users },
  { name: "Órdenes", href: "/admin/ordenes", icon: ShoppingCart },
  { name: "Estadísticas", href: "/admin/estadisticas", icon: BarChart3 },
  { name: "Marketplaces", href: "/admin/marketplaces", icon: Store },
  { name: "Configuración", href: "/admin/configuracion", icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-card border-r border-border">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-primary">BuyFlow Admin</h2>
        <p className="text-sm text-muted-foreground mt-1">Panel de Administración</p>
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
