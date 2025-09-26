"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Heart, Minus, Plus, ArrowLeft, Share, Truck, Shield, RotateCcw } from "lucide-react"
import { AddToCartButton } from "@/components/products/add-to-cart-button"

interface Product {
  id: string
  name: string
  description: string
  price: number
  comparePrice?: number
  images: string[]
  rating: number
  reviews: number
  badge?: string
  category: string
  brand: string
  inStock: boolean
  stockQuantity: number
  specifications: Record<string, string>
}

const productData: Record<string, Product> = {
  "990e8400-e29b-41d4-a716-446655440001": {
    id: "990e8400-e29b-41d4-a716-446655440001",
    name: "Smartphone TechFlow Pro Max",
    description:
      "Smartphone de última generación con cámara de 108MP, 256GB de almacenamiento y batería de larga duración. Diseñado para profesionales que buscan el máximo rendimiento en un dispositivo móvil.",
    price: 899.99,
    comparePrice: 999.99,
    images: [
      "/modern-smartphone-front-view-premium-design.jpg",
      "/smartphone-back-view-camera-system.jpg",
      "/smartphone-side-view-premium-materials.jpg",
      "/smartphone-accessories-box-contents.jpg",
    ],
    rating: 4.8,
    reviews: 124,
    badge: "Más Vendido",
    category: "Electrónicos",
    brand: "TechFlow",
    inStock: true,
    stockQuantity: 50,
    specifications: {
      Pantalla: "6.7 pulgadas OLED",
      Procesador: "A17 Pro Chip",
      Memoria: "256GB",
      Cámara: "108MP + 12MP + 12MP",
      Batería: "4500mAh",
      Sistema: "iOS 17",
      Conectividad: "5G, WiFi 6E, Bluetooth 5.3",
    },
  },
}

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params.id as string
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 500))

      const productInfo = productData[productId]
      setProduct(productInfo || null)
      setLoading(false)
    }

    loadProduct()
  }, [productId])

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= (product?.stockQuantity || 1)) {
      setQuantity(newQuantity)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Cargando producto...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
          <Button asChild>
            <Link href="/productos">Volver al catálogo</Link>
          </Button>
        </div>
      </div>
    )
  }

  const discountPercentage = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-muted/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary">
              Inicio
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/productos" className="text-muted-foreground hover:text-primary">
              Productos
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link
              href={`/categorias/${product.category.toLowerCase()}`}
              className="text-muted-foreground hover:text-primary"
            >
              {product.category}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/productos">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al catálogo
          </Link>
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? "border-primary" : "border-transparent"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {product.badge && <Badge className="mb-2">{product.badge}</Badge>}
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">{product.name}</h1>
            <p className="text-muted-foreground">Por {product.brand}</p>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating} ({product.reviews} reseñas)
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-primary">${product.price}</span>
                {product.comparePrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">${product.comparePrice}</span>
                    <Badge variant="destructive">{discountPercentage}% OFF</Badge>
                  </>
                )}
              </div>
              {product.comparePrice && (
                <p className="text-sm text-green-600">Ahorras ${(product.comparePrice - product.price).toFixed(2)}</p>
              )}
            </div>

            <Separator />

            <div className="space-y-2">
              {product.inStock ? (
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-600 font-medium">En stock</span>
                  <span className="text-muted-foreground">({product.stockQuantity} disponibles)</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                  <span className="text-red-600 font-medium">Agotado</span>
                </div>
              )}
            </div>

            {product.inStock && (
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="font-medium">Cantidad:</span>
                  <div className="flex items-center border rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="px-4 py-2 font-medium">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stockQuantity}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <AddToCartButton product={product} quantity={quantity} size="lg" className="w-full" />
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" size="lg">
                      <Heart className="h-4 w-4 mr-2" />
                      Favoritos
                    </Button>
                    <Button variant="outline" size="lg">
                      <Share className="h-4 w-4 mr-2" />
                      Compartir
                    </Button>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="flex items-center space-x-2 text-sm">
                <Truck className="h-4 w-4 text-primary" />
                <span>Envío gratis</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Shield className="h-4 w-4 text-primary" />
                <span>Garantía 1 año</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <RotateCcw className="h-4 w-4 text-primary" />
                <span>30 días devolución</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="description">Descripción</TabsTrigger>
              <TabsTrigger value="specifications">Especificaciones</TabsTrigger>
              <TabsTrigger value="reviews">Reseñas ({product.reviews})</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="specifications" className="mt-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="grid gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b last:border-b-0">
                        <span className="font-medium">{key}</span>
                        <span className="text-muted-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Las reseñas se cargarán próximamente...</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
