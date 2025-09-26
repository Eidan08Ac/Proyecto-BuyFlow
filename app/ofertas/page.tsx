"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2, Star } from "lucide-react"

interface OfferProduct {
  id: string
  name: string
  price: number | null
  comparePrice?: number | null
  category?: { name: string } | null
  brand?: { name: string } | null
  imageUrl?: string | null
}

// Sugeridas para modo frontend (sin BD)
const SUGGESTED_OFFERS: OfferProduct[] = [
  {
    id: "offer-auriculares",
    name: "Auriculares TechFlow Wireless",
    price: 199.99,
    comparePrice: 249.99,
    category: { name: "Audio" },
    brand: { name: "TechFlow" },
    imageUrl: "/wireless-headphones-black-premium.jpg",
  },
  {
    id: "offer-vestido",
    name: "Vestido Elegante Black",
    price: 89.99,
    comparePrice: 119.99,
    category: { name: "Vestidos" },
    brand: { name: "StyleMax" },
    imageUrl: "/elegant-black-dress-fashion.jpg",
  },
  {
    id: "offer-sofa",
    name: "Sofá HomeComfort Deluxe",
    price: 599.99,
    comparePrice: 799.99,
    category: { name: "Hogar" },
    brand: { name: "HomeComfort" },
    imageUrl: "/comfortable-brown-leather-sofa.jpg",
  },
]

// Fallback de imágenes por categoría
const CATEGORY_IMAGE_FALLBACK: Record<string, string> = {
  Audio: "/wireless-headphones-black-premium.jpg",
  Electrónicos: "/modern-smartphone-with-premium-design.jpg",
  Computadoras: "/sleek-ultrabook-laptop-silver.jpg",
  Hogar: "/comfortable-brown-leather-sofa.jpg",
  Ropa: "/elegant-black-dress-fashion.jpg",
  Vestidos: "/elegant-black-dress-fashion.jpg",
  Zapatos: "/placeholder.jpg",
  Deportes: "/mountain-bike-red-sports.jpg",
  Libros: "/programming-book-cover-technology.jpg",
  Accesorios: "/generic-wireless-earbuds.png",
}

function getOfferImage(p: OfferProduct): string {
  if (p.imageUrl) return p.imageUrl
  const cat = p.category?.name
  if (cat && CATEGORY_IMAGE_FALLBACK[cat]) return CATEGORY_IMAGE_FALLBACK[cat]
  const n = p.name.toLowerCase()
  if (n.includes("auricular") || n.includes("headphone")) return CATEGORY_IMAGE_FALLBACK["Audio"]
  if (n.includes("vestido")) return CATEGORY_IMAGE_FALLBACK["Vestidos"]
  if (n.includes("sof")) return CATEGORY_IMAGE_FALLBACK["Hogar"]
  if (n.includes("laptop") || n.includes("comput")) return CATEGORY_IMAGE_FALLBACK["Computadoras"]
  if (n.includes("libro")) return CATEGORY_IMAGE_FALLBACK["Libros"]
  return "/placeholder.jpg"
}

export default function OffersPage() {
  const [products, setProducts] = useState<OfferProduct[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const res = await fetch("/api/offers")
        if (res.ok) {
          const data = await res.json()
          const fetched: OfferProduct[] = data.products ?? []
          if (fetched.length > 0) {
            setProducts(fetched)
          } else {
            setProducts(SUGGESTED_OFFERS)
          }
        } else {
          setProducts(SUGGESTED_OFFERS)
        }
      } catch (e) {
        setProducts(SUGGESTED_OFFERS)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin mr-2" /> Cargando ofertas...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-muted/20">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Ofertas</h1>
          <p className="text-muted-foreground">Productos destacados y con descuento</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center text-muted-foreground">No hay ofertas disponibles.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => {
              const img = getOfferImage(p)
              const discount = p.price != null && p.comparePrice ? Math.max(0, Math.round((1 - p.price / p.comparePrice) * 100)) : null
              const isSuggested = p.id.startsWith("offer-")
              const productHref = isSuggested
                ? `/productos?search=${encodeURIComponent(p.name)}`
                : `/productos/${encodeURIComponent(p.id)}`
              return (
              <Card key={p.id} className="group product-card-hover border-0 shadow-md hover:shadow-xl transition-shadow">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg bg-muted h-56">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <Badge variant="secondary" className="bg-destructive text-destructive-foreground">Oferta</Badge>
                      {discount != null && discount > 0 && (
                        <Badge variant="secondary" className="bg-green-600 text-white">-{discount}%</Badge>
                      )}
                    </div>
                    <div className="absolute bottom-3 left-3 text-white font-semibold drop-shadow">{p.category?.name || "General"}</div>
                  </div>

                  <div className="p-6">
                    <div className="mb-2">
                      <Badge variant="outline" className="text-xs">
                        {p.category?.name || "General"}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      <Link href={productHref}>{p.name}</Link>
                    </h3>
                    {p.brand?.name && (
                      <p className="text-sm text-muted-foreground mb-3">{p.brand.name}</p>
                    )}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-primary">
                          {p.price != null ? `$${p.price}` : "--"}
                        </span>
                        {p.comparePrice != null && (
                          <span className="text-sm text-muted-foreground line-through">${p.comparePrice}</span>
                        )}
                      </div>
                    </div>
                    <Button asChild className="w-full">
                      <Link href={`/productos?search=${encodeURIComponent(p.name)}`}>Ver producto</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )})}
          </div>
        )}
      </div>
    </div>
  )
}
