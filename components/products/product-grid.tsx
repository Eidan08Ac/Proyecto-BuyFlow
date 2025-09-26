"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, Loader2 } from "lucide-react"
import { AddToCartButton } from "@/components/products/add-to-cart-button"

// ATRIBUTOS DE CALIDAD:
// Rendimiento: Paginación y lazy loading para manejar grandes catálogos
// Usabilidad: Grid responsivo con información clara de productos
// Escalabilidad: Componente reutilizable para diferentes contextos

interface Product {
  id: string
  name: string
  price: number
  comparePrice?: number
  image: string
  rating: number
  reviews: number
  badge?: string
  category: string
  brand: string
  inStock: boolean
  stockQuantity: number
}

interface ProductGridProps {
  searchQuery: string
  filters: Record<string, string[]>
  sortBy: string
}

// Datos simulados - en producción vendrían de la API
const allProducts: Product[] = [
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
    id: "990e8400-e29b-41d4-a716-446655440003",
    name: "Camiseta StyleMax Premium",
    price: 29.99,
    comparePrice: 39.99,
    image: "/premium-cotton-t-shirt-blue.jpg",
    rating: 4.5,
    reviews: 156,
    category: "Ropa",
    brand: "StyleMax",
    inStock: true,
    stockQuantity: 100,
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
    category: "Ropa",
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
  {
    id: "990e8400-e29b-41d4-a716-446655440006",
    name: "Bicicleta SportsPro Mountain",
    price: 449.99,
    comparePrice: 549.99,
    image: "/mountain-bike-red-sports.jpg",
    rating: 4.4,
    reviews: 78,
    category: "Deportes",
    brand: "SportsPro",
    inStock: false,
    stockQuantity: 0,
  },
  {
    id: "990e8400-e29b-41d4-a716-446655440007",
    name: "Libro Programación Avanzada",
    price: 49.99,
    comparePrice: 59.99,
    image: "/programming-book-cover-technology.jpg",
    rating: 4.8,
    reviews: 234,
    category: "Libros",
    brand: "BookWorld",
    inStock: true,
    stockQuantity: 75,
  },
  {
    id: "990e8400-e29b-41d4-a716-446655440008",
    name: "Auriculares TechFlow Wireless",
    price: 199.99,
    image: "/wireless-headphones-black-premium.jpg",
    rating: 4.6,
    reviews: 189,
    badge: "Nuevo",
    category: "Electrónicos",
    brand: "TechFlow",
    inStock: true,
    stockQuantity: 40,
  },
]

export function ProductGrid({ searchQuery, filters, sortBy }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const productsPerPage = 12

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true)

      // Simular delay de API
      await new Promise((resolve) => setTimeout(resolve, 500))

      let filteredProducts = [...allProducts]

      // Aplicar búsqueda
      if (searchQuery) {
        filteredProducts = filteredProducts.filter(
          (product) =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.brand.toLowerCase().includes(searchQuery.toLowerCase()),
        )
      }

      // Aplicar filtros
      Object.entries(filters).forEach(([category, values]) => {
        if (values.length > 0) {
          filteredProducts = filteredProducts.filter((product) => {
            switch (category) {
              case "category":
                return values.includes(product.category)
              case "brand":
                return values.includes(product.brand)
              case "price":
                return values.some((range) => {
                  const [min, max] = range.split("-").map(Number)
                  return product.price >= min && (max ? product.price <= max : true)
                })
              case "rating":
                return values.some((rating) => product.rating >= Number(rating))
              case "availability":
                return values.includes("inStock") ? product.inStock : !product.inStock
              default:
                return true
            }
          })
        }
      })

      // Aplicar ordenamiento
      switch (sortBy) {
        case "price-low":
          filteredProducts.sort((a, b) => a.price - b.price)
          break
        case "price-high":
          filteredProducts.sort((a, b) => b.price - a.price)
          break
        case "rating":
          filteredProducts.sort((a, b) => b.rating - a.rating)
          break
        case "newest":
          // En producción se ordenaría por fecha de creación
          filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
          break
        default:
          // featured - mantener orden original
          break
      }

      setProducts(filteredProducts)
      setHasMore(filteredProducts.length > productsPerPage)
      setLoading(false)
    }

    loadProducts()
    setPage(1)
  }, [searchQuery, filters, sortBy])

  const displayedProducts = products.slice(0, page * productsPerPage)

  const loadMore = () => {
    setPage((prev) => prev + 1)
    setHasMore(displayedProducts.length + productsPerPage < products.length)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Cargando productos...</span>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold mb-2">No se encontraron productos</h3>
        <p className="text-muted-foreground">Intenta ajustar tus filtros o términos de búsqueda</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Mostrando {displayedProducts.length} de {products.length} productos
        </p>
      </div>

      <div className="marketplace-grid mb-8">
        {displayedProducts.map((product) => (
          <Card key={product.id} className="group product-card-hover border-0 shadow-md">
            <CardContent className="p-0">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-primary text-primary-foreground">
                      {product.badge}
                    </Badge>
                  </div>
                )}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Badge variant="destructive">Agotado</Badge>
                  </div>
                )}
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

                <p className="text-sm text-muted-foreground mb-3">{product.brand}</p>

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

      {hasMore && (
        <div className="text-center">
          <Button onClick={loadMore} variant="outline" size="lg">
            Cargar Más Productos
          </Button>
        </div>
      )}
    </div>
  )
}
