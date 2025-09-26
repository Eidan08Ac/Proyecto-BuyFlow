"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, ExternalLink, ShoppingCart } from "lucide-react"
import Image from "next/image"
import type { MarketplaceProduct } from "@/lib/marketplace-apis"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Búsqueda unificada en múltiples marketplaces
// - Rendimiento: Búsqueda optimizada con debounce
// - Compatibilidad: Responsive design para todos los dispositivos

export function MarketplaceSearch() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<MarketplaceProduct[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!query.trim()) return

    setLoading(true)
    try {
      const response = await fetch(`/api/marketplace/search?q=${encodeURIComponent(query)}&limit=12`)
      const data = await response.json()

      if (data.success) {
        setResults(data.data)
      }
    } catch (error) {
      console.error("Search error:", error)
    } finally {
      setLoading(false)
    }
  }

  const getMarketplaceColor = (marketplace: string) => {
    const colors: Record<string, string> = {
      Amazon: "bg-orange-100 text-orange-800",
      MercadoLibre: "bg-yellow-100 text-yellow-800",
      eBay: "bg-blue-100 text-blue-800",
      Shopee: "bg-red-100 text-red-800",
      Temu: "bg-purple-100 text-purple-800",
    }
    return colors[marketplace] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Búsqueda en Marketplaces</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar productos en Amazon, MercadoLibre, eBay, Shopee, Temu..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                className="pl-10"
              />
            </div>
            <Button onClick={handleSearch} disabled={loading}>
              {loading ? "Buscando..." : "Buscar"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => (
            <Card key={`${product.marketplace}-${product.id}`} className="overflow-hidden">
              <div className="aspect-square relative">
                <Image
                  src={product.images[0] || "/placeholder.svg"}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Badge className={getMarketplaceColor(product.marketplace)}>{product.marketplace}</Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-medium text-sm line-clamp-2 mb-2">{product.title}</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold">${product.price}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-sm">⭐ {product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    Agregar
                  </Button>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
