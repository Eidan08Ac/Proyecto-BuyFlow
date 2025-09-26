import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Lista clara de órdenes recientes con estados visuales
// - Mantenibilidad: Componente reutilizable para mostrar órdenes
// - Escalabilidad: Estructura preparada para paginación

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Juan Pérez",
    total: "$299.99",
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "ORD-002",
    customer: "María García",
    total: "$159.50",
    status: "pending",
    date: "2024-01-15",
  },
  {
    id: "ORD-003",
    customer: "Carlos López",
    total: "$89.99",
    status: "processing",
    date: "2024-01-14",
  },
  {
    id: "ORD-004",
    customer: "Ana Martínez",
    total: "$449.00",
    status: "completed",
    date: "2024-01-14",
  },
]

const statusColors = {
  completed: "bg-green-100 text-green-800",
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
}

const statusLabels = {
  completed: "Completada",
  pending: "Pendiente",
  processing: "Procesando",
}

export function RecentOrders() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Órdenes Recientes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="space-y-1">
                <p className="font-medium">{order.id}</p>
                <p className="text-sm text-muted-foreground">{order.customer}</p>
                <p className="text-xs text-muted-foreground">{order.date}</p>
              </div>
              <div className="text-right space-y-1">
                <p className="font-medium">{order.total}</p>
                <Badge className={statusColors[order.status as keyof typeof statusColors]}>
                  {statusLabels[order.status as keyof typeof statusLabels]}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
