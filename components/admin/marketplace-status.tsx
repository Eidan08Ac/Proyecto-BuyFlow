"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Settings, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import { useState, useEffect } from "react"
import { MarketplaceFactory } from "@/lib/marketplace-apis"

// ATRIBUTOS DE CALIDAD:
// - Disponibilidad: Monitoreo en tiempo real del estado de APIs
// - Usabilidad: Indicadores visuales claros del estado
// - Mantenibilidad: Componente reutilizable para estado de servicios

interface MarketplaceStatusData {
  name: string
  status: "connected" | "disconnected" | "error"
  lastSync: string
  products: number
}

export function MarketplaceStatus() {
  const [marketplaces, setMarketplaces] = useState<MarketplaceStatusData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkMarketplaceStatus = async () => {
      const apis = MarketplaceFactory.getAllAPIs()
      const statusData: MarketplaceStatusData[] = []

      for (const api of apis) {
        try {
          const isAvailable = await api.isAvailable()
          statusData.push({
            name: api.name,
            status: isAvailable ? "connected" : "disconnected",
            lastSync: new Date().toLocaleString(),
            products: Math.floor(Math.random() * 1000) + 100, // Simulado
          })
        } catch (error) {
          statusData.push({
            name: api.name,
            status: "error",
            lastSync: "Never",
            products: 0,
          })
        }
      }

      setMarketplaces(statusData)
      setLoading(false)
    }

    checkMarketplaceStatus()
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "disconnected":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      default:
        return <XCircle className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800"
      case "disconnected":
        return "bg-red-100 text-red-800"
      case "error":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Estado de Marketplaces</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-16 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Estado de Marketplaces</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {marketplaces.map((marketplace) => (
            <div key={marketplace.name} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                {getStatusIcon(marketplace.status)}
                <div>
                  <p className="font-medium">{marketplace.name}</p>
                  <p className="text-sm text-muted-foreground">{marketplace.products} productos sincronizados</p>
                  <p className="text-xs text-muted-foreground">Última sincronización: {marketplace.lastSync}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getStatusColor(marketplace.status)}>
                  {marketplace.status === "connected"
                    ? "Conectado"
                    : marketplace.status === "disconnected"
                      ? "Desconectado"
                      : "Error"}
                </Badge>
                <Button size="sm" variant="outline">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
