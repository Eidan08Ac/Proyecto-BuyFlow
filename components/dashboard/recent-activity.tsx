import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Heart, Star, Package } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Historial claro de actividades recientes
// - Rendimiento: Lista optimizada con datos simulados
// - Escalabilidad: Estructura preparada para datos reales

const activities = [
  {
    id: 1,
    type: "order",
    title: "Pedido realizado",
    description: "iPhone 15 Pro - $999.99",
    time: "Hace 2 horas",
    icon: ShoppingBag,
    status: "processing",
  },
  {
    id: 2,
    type: "wishlist",
    title: "Agregado a lista de deseos",
    description: "MacBook Air M3",
    time: "Hace 1 día",
    icon: Heart,
    status: "saved",
  },
  {
    id: 3,
    type: "review",
    title: "Reseña publicada",
    description: "AirPods Pro - 5 estrellas",
    time: "Hace 3 días",
    icon: Star,
    status: "completed",
  },
  {
    id: 4,
    type: "delivery",
    title: "Pedido entregado",
    description: "Samsung Galaxy S24",
    time: "Hace 1 semana",
    icon: Package,
    status: "delivered",
  },
]

const statusColors = {
  processing: "bg-blue-100 text-blue-800",
  saved: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  delivered: "bg-green-100 text-green-800",
}

const statusLabels = {
  processing: "Procesando",
  saved: "Guardado",
  completed: "Completado",
  delivered: "Entregado",
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividad Reciente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <activity.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <Badge className={statusColors[activity.status as keyof typeof statusColors]}>
                    {statusLabels[activity.status as keyof typeof statusLabels]}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
