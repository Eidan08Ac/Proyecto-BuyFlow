import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingBag, Heart, Star, Package } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Estadísticas claras y visuales del usuario
// - Rendimiento: Componente ligero con datos estáticos optimizados
// - Escalabilidad: Estructura preparada para datos dinámicos

export function ProfileStats() {
  const stats = [
    {
      title: "Pedidos Totales",
      value: "24",
      icon: ShoppingBag,
      color: "text-blue-600",
    },
    {
      title: "Lista de Deseos",
      value: "12",
      icon: Heart,
      color: "text-red-600",
    },
    {
      title: "Reseñas",
      value: "8",
      icon: Star,
      color: "text-yellow-600",
    },
    {
      title: "Productos Guardados",
      value: "35",
      icon: Package,
      color: "text-green-600",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Estadísticas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stats.map((stat) => (
            <div key={stat.title} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
                <span className="text-sm font-medium">{stat.title}</span>
              </div>
              <span className="font-bold">{stat.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
