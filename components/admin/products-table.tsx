import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye } from "lucide-react"
import Image from "next/image"

// ATRIBUTOS DE CALIDAD:
// - Rendimiento: Tabla optimizada con imágenes lazy loading
// - Usabilidad: Acciones claras para cada producto
// - Escalabilidad: Estructura preparada para paginación y filtros

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Electrónicos",
    price: "$999.99",
    stock: 25,
    status: "active",
    marketplace: "Amazon",
    image: "/modern-smartphone.png",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    category: "Electrónicos",
    price: "$849.99",
    stock: 15,
    status: "active",
    marketplace: "MercadoLibre",
    image: "/samsung-galaxy-smartphone.png",
  },
  {
    id: 3,
    name: "MacBook Air M3",
    category: "Computadoras",
    price: "$1,299.99",
    stock: 8,
    status: "low_stock",
    marketplace: "eBay",
    image: "/macbook.jpg",
  },
  {
    id: 4,
    name: "AirPods Pro",
    category: "Accesorios",
    price: "$249.99",
    stock: 0,
    status: "out_of_stock",
    marketplace: "Shopee",
    image: "/generic-wireless-earbuds.png",
  },
]

const statusColors = {
  active: "bg-green-100 text-green-800",
  low_stock: "bg-yellow-100 text-yellow-800",
  out_of_stock: "bg-red-100 text-red-800",
}

const statusLabels = {
  active: "Activo",
  low_stock: "Stock Bajo",
  out_of_stock: "Sin Stock",
}

export function ProductsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Productos ({products.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Producto</th>
                <th className="text-left p-2">Categoría</th>
                <th className="text-left p-2">Precio</th>
                <th className="text-left p-2">Stock</th>
                <th className="text-left p-2">Estado</th>
                <th className="text-left p-2">Marketplace</th>
                <th className="text-left p-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b hover:bg-accent/50">
                  <td className="p-2">
                    <div className="flex items-center gap-3">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={50}
                        height={50}
                        className="rounded-lg object-cover"
                      />
                      <span className="font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-2 text-muted-foreground">{product.category}</td>
                  <td className="p-2 font-medium">{product.price}</td>
                  <td className="p-2">{product.stock}</td>
                  <td className="p-2">
                    <Badge className={statusColors[product.status as keyof typeof statusColors]}>
                      {statusLabels[product.status as keyof typeof statusLabels]}
                    </Badge>
                  </td>
                  <td className="p-2 text-muted-foreground">{product.marketplace}</td>
                  <td className="p-2">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-4 w-4" />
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
