import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, ShoppingCart, Trash2, ExternalLink } from "lucide-react"
import Image from "next/image"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Gestión intuitiva de productos favoritos
// - Rendimiento: Lista optimizada con lazy loading de imágenes
// - Escalabilidad: Estructura preparada para grandes listas

const wishlistItems = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    price: "$1,199.99",
    originalPrice: "$1,299.99",
    image: "/modern-smartphone.png",
    marketplace: "Amazon",
    availability: "in_stock",
    rating: 4.8,
    addedDate: "2024-01-10",
  },
  {
    id: 2,
    name: "MacBook Pro M3",
    price: "$1,999.99",
    originalPrice: "$2,199.99",
    image: "/macbook.jpg",
    marketplace: "eBay",
    availability: "limited",
    rating: 4.9,
    addedDate: "2024-01-08",
  },
  {
    id: 3,
    name: "AirPods Pro 2",
    price: "$249.99",
    originalPrice: "$279.99",
    image: "/generic-wireless-earbuds.png",
    marketplace: "Shopee",
    availability: "out_of_stock",
    rating: 4.6,
    addedDate: "2024-01-05",
  },
]

const availabilityColors = {
  in_stock: "bg-green-100 text-green-800",
  limited: "bg-yellow-100 text-yellow-800",
  out_of_stock: "bg-red-100 text-red-800",
}

const availabilityLabels = {
  in_stock: "Disponible",
  limited: "Stock Limitado",
  out_of_stock: "Agotado",
}

export default function WishlistPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-balance">Lista de Deseos</h1>
          <p className="text-muted-foreground">Productos que te interesan</p>
        </div>
        <Button>
          <ShoppingCart className="h-4 w-4 mr-2" />
          Agregar Todo al Carrito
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
              <Input placeholder="Buscar en lista de deseos..." className="pl-10" />
            </div>
            <Button variant="outline">Filtrar por Disponibilidad</Button>
            <Button variant="outline">Ordenar por Precio</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {wishlistItems.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <div className="aspect-square relative">
              <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              <div className="absolute top-2 right-2">
                <Badge className="bg-white/90 text-gray-800">{item.marketplace}</Badge>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-medium text-sm line-clamp-2 mb-2">{item.name}</h3>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg font-bold">{item.price}</span>
                {item.originalPrice !== item.price && (
                  <span className="text-sm text-muted-foreground line-through">{item.originalPrice}</span>
                )}
              </div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1">
                  <span className="text-sm">⭐ {item.rating}</span>
                </div>
                <Badge className={availabilityColors[item.availability as keyof typeof availabilityColors]}>
                  {availabilityLabels[item.availability as keyof typeof availabilityLabels]}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Agregado el {item.addedDate}</p>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1" disabled={item.availability === "out_of_stock"}>
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  {item.availability === "out_of_stock" ? "Agotado" : "Agregar"}
                </Button>
                <Button size="sm" variant="outline">
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
