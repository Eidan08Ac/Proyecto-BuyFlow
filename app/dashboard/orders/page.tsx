import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Eye, Download, RefreshCw } from "lucide-react"
import Image from "next/image"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Vista clara del historial de pedidos
// - Escalabilidad: Tabla preparada para paginación y filtros
// - Mantenibilidad: Componente modular para gestión de órdenes

const orders = [
  {
    id: "ORD-2024-001",
    date: "2024-01-15",
    status: "delivered",
    total: "$299.99",
    items: [
      {
        name: "iPhone 15 Pro",
        image: "/modern-smartphone.png",
        quantity: 1,
        price: "$299.99",
      },
    ],
    marketplace: "Amazon",
  },
  {
    id: "ORD-2024-002",
    date: "2024-01-12",
    status: "processing",
    total: "$159.50",
    items: [
      {
        name: "Samsung Galaxy S24",
        image: "/samsung-galaxy-smartphone.png",
        quantity: 1,
        price: "$159.50",
      },
    ],
    marketplace: "MercadoLibre",
  },
  {
    id: "ORD-2024-003",
    date: "2024-01-10",
    status: "shipped",
    total: "$449.00",
    items: [
      {
        name: "MacBook Air M3",
        image: "/macbook.jpg",
        quantity: 1,
        price: "$449.00",
      },
    ],
    marketplace: "eBay",
  },
]

const statusColors = {
  delivered: "bg-green-100 text-green-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  cancelled: "bg-red-100 text-red-800",
}

const statusLabels = {
  delivered: "Entregado",
  processing: "Procesando",
  shipped: "Enviado",
  cancelled: "Cancelado",
}

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-balance">Mis Pedidos</h1>
          <p className="text-muted-foreground">Historial completo de tus compras</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar pedidos..." className="pl-10" />
            </div>
            <Button variant="outline">Filtrar por Estado</Button>
            <Button variant="outline">Filtrar por Fecha</Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{order.id}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Pedido realizado el {order.date} • {order.marketplace}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{order.total}</p>
                  <Badge className={statusColors[order.status as keyof typeof statusColors]}>
                    {statusLabels[order.status as keyof typeof statusLabels]}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={60}
                      height={60}
                      className="rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Cantidad: {item.quantity} • {item.price}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="flex gap-2 pt-4 border-t">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Ver Detalles
                  </Button>
                  <Button size="sm" variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Reordenar
                  </Button>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Factura
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
