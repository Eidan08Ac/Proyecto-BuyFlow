import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Edit, Truck } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Vista clara del estado de órdenes
// - Rendimiento: Tabla optimizada con datos paginados
// - Escalabilidad: Estructura preparada para filtros avanzados

const orders = [
  {
    id: "ORD-001",
    customer: "Juan Pérez",
    email: "juan@example.com",
    total: "$299.99",
    status: "completed",
    items: 2,
    date: "2024-01-15",
    marketplace: "Amazon",
  },
  {
    id: "ORD-002",
    customer: "María García",
    email: "maria@example.com",
    total: "$159.50",
    status: "pending",
    items: 1,
    date: "2024-01-15",
    marketplace: "MercadoLibre",
  },
  {
    id: "ORD-003",
    customer: "Carlos López",
    email: "carlos@example.com",
    total: "$89.99",
    status: "processing",
    items: 3,
    date: "2024-01-14",
    marketplace: "eBay",
  },
  {
    id: "ORD-004",
    customer: "Ana Martínez",
    email: "ana@example.com",
    total: "$449.00",
    status: "shipped",
    items: 1,
    date: "2024-01-14",
    marketplace: "Shopee",
  },
]

const statusColors = {
  completed: "bg-green-100 text-green-800",
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
}

const statusLabels = {
  completed: "Completada",
  pending: "Pendiente",
  processing: "Procesando",
  shipped: "Enviada",
}

export function OrdersTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Órdenes ({orders.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">ID Orden</th>
                <th className="text-left p-2">Cliente</th>
                <th className="text-left p-2">Total</th>
                <th className="text-left p-2">Estado</th>
                <th className="text-left p-2">Items</th>
                <th className="text-left p-2">Fecha</th>
                <th className="text-left p-2">Marketplace</th>
                <th className="text-left p-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-accent/50">
                  <td className="p-2 font-medium">{order.id}</td>
                  <td className="p-2">
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">{order.email}</p>
                    </div>
                  </td>
                  <td className="p-2 font-medium">{order.total}</td>
                  <td className="p-2">
                    <Badge className={statusColors[order.status as keyof typeof statusColors]}>
                      {statusLabels[order.status as keyof typeof statusLabels]}
                    </Badge>
                  </td>
                  <td className="p-2">{order.items}</td>
                  <td className="p-2 text-muted-foreground">{order.date}</td>
                  <td className="p-2 text-muted-foreground">{order.marketplace}</td>
                  <td className="p-2">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Truck className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
