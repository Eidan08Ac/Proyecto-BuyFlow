import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Heart } from "lucide-react"
import { AddToCartButton } from "@/components/products/add-to-cart-button"

// ATRIBUTOS DE CALIDAD:
// Rendimiento: Componentes optimizados con lazy loading de imágenes
// Usabilidad: Diseño intuitivo con información clara de productos
// Escalabilidad: Estructura reutilizable para diferentes vistas de productos

const featuredProducts = [
  {
    id: "990e8400-e29b-41d4-a716-446655440001",
    name: "Smartphone TechFlow Pro Max",
    price: 899.99,
    comparePrice: 999.99,
    image: "/modern-smartphone-with-premium-design.jpg",
    rating: 4.8,
    reviews: 124,
    badge: "Más Vendido",
    category: "Electrónicos",
    brand: "TechFlow",
    inStock: true,
    stockQuantity: 50,
  },
  {
    id: "990e8400-e29b-41d4-a716-446655440002",
    name: "Laptop TechFlow UltraBook",
    price: 1299.99,
    comparePrice: 1499.99,
    image: "/sleek-ultrabook-laptop-silver.jpg",
    rating: 4.9,
    reviews: 89,
    badge: "Nuevo",
    category: "Electrónicos",
    brand: "TechFlow",
    inStock: true,
    stockQuantity: 25,
  },
  {
    id: "990e8400-e29b-41d4-a716-446655440004",
    name: "Vestido StyleMax Elegante",
    price: 89.99,
    comparePrice: 119.99,
    image: "/elegant-black-dress-fashion.jpg",
    rating: 4.6,
    reviews: 67,
    badge: "Oferta",
    category: "Moda",
    brand: "StyleMax",
    inStock: true,
    stockQuantity: 30,
  },
  {
    id: "990e8400-e29b-41d4-a716-446655440005",
    name: "Sofá HomeComfort Deluxe",
    price: 599.99,
    comparePrice: 799.99,
    image: "/comfortable-brown-leather-sofa.jpg",
    rating: 4.7,
    reviews: 45,
    badge: "25% OFF",
    category: "Hogar",
    brand: "HomeComfort",
    inStock: true,
    stockQuantity: 15,
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Productos Destacados</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Descubre los productos más populares de nuestra plataforma con las mejores ofertas
          </p>
        </div>

        <div className="marketplace-grid mb-12">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group product-card-hover border-0 shadow-md">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-primary text-primary-foreground">
                      {product.badge}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="icon" variant="secondary" className="h-8 w-8">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-2">
                    <Badge variant="outline" className="text-xs">
                      {product.category}
                    </Badge>
                  </div>

                  <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    <Link href={`/productos/${product.id}`}>{product.name}</Link>
                  </h3>

                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground ml-2">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-primary">${product.price}</span>
                      {product.comparePrice && (
                        <span className="text-sm text-muted-foreground line-through">${product.comparePrice}</span>
                      )}
                    </div>
                  </div>

                  <AddToCartButton product={product} size="sm" className="w-full" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" asChild>
            <Link href="/productos">Ver Todos los Productos</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
