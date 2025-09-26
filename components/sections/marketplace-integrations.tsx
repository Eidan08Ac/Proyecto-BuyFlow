"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Globe, Zap, Shield } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// Escalabilidad: Diseño preparado para agregar más integraciones
// Usabilidad: Información clara sobre las integraciones disponibles
// Mantenibilidad: Componente modular y reutilizable

const integrations = [
  {
    name: "Amazon",
    description: "Sincroniza productos y órdenes con el marketplace más grande del mundo",
    logo: "/amazon-logo.png",
    status: "Activo",
    features: ["Sincronización automática", "Gestión de inventario", "Análisis de ventas"],
  },
  {
    name: "MercadoLibre",
    description: "Conecta con el marketplace líder en América Latina",
    logo: "/mercadolibre-logo.jpg",
    status: "Activo",
    features: ["Publicación masiva", "Control de precios", "Métricas detalladas"],
  },
  {
    name: "eBay",
    description: "Accede al mercado global de subastas y ventas directas",
    logo: "/ebay-logo.jpg",
    status: "Activo",
    features: ["Gestión de subastas", "Envíos internacionales", "Reputación de vendedor"],
  },
  {
    name: "Shopee",
    description: "Expande tu negocio al mercado asiático en crecimiento",
    logo: "/generic-e-commerce-logo.png",
    status: "Próximamente",
    features: ["Marketing integrado", "Logística local", "Pagos seguros"],
  },
  {
    name: "Temu",
    description: "Conecta con la plataforma de comercio global emergente",
    logo: "/generic-online-marketplace-logo.png",
    status: "Próximamente",
    features: ["Precios competitivos", "Envío global", "Soporte multiidioma"],
  },
]

const moreIntegrations = [
  {
    name: "Etsy",
    description: "Vende productos artesanales y únicos a una audiencia global",
    logo: "/generic-e-commerce-logo.png",
    status: "Próximamente",
    features: ["Listados personalizados", "Gestión de pedidos", "Insights de tienda"],
  },
  {
    name: "Allegro",
    description: "Marketplace líder en Europa Central con alta conversión",
    logo: "/generic-online-marketplace-logo.png",
    status: "Próximamente",
    features: ["Localización", "Promociones", "Logística integrada"],
  },
  {
    name: "Walmart",
    description: "Accede a millones de clientes en Norteamérica",
    logo: "/generic-e-commerce-logo.png",
    status: "Próximamente",
    features: ["Catálogo masivo", "Precios competitivos", "Reportes avanzados"],
  },
]

export function MarketplaceIntegrations() {
  const [expanded, setExpanded] = useState(false)
  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Integraciones de Marketplace</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Conecta con las principales plataformas de comercio electrónico del mundo desde un solo lugar
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {integrations.map((integration, index) => (
            <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <img
                    src={integration.logo || "/placeholder.svg"}
                    alt={`${integration.name} logo`}
                    className="h-8 object-contain"
                  />
                  <Badge
                    variant={integration.status === "Activo" ? "default" : "secondary"}
                    className={integration.status === "Activo" ? "bg-green-500" : ""}
                  >
                    {integration.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{integration.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">{integration.description}</p>
                <div className="space-y-2">
                  {integration.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Globe className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Alcance Global</h3>
            <p className="text-muted-foreground text-sm">
              Vende en múltiples países y regiones con una sola plataforma
            </p>
          </div>
          <div className="text-center">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Sincronización Automática</h3>
            <p className="text-muted-foreground text-sm">Inventario, precios y órdenes se actualizan en tiempo real</p>
          </div>
          <div className="text-center">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Seguridad Garantizada</h3>
            <p className="text-muted-foreground text-sm">Todas las conexiones están encriptadas y protegidas</p>
          </div>
        </div>

        {/* Toggle more integrations */}
        <div className="text-center">
          <Button size="lg" onClick={() => setExpanded((v) => !v)}>
            {expanded ? "Mostrar menos" : "Explorar Integraciones"}
          </Button>
        </div>

        {expanded && (
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {moreIntegrations.map((integration, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <img
                      src={integration.logo || "/placeholder.svg"}
                      alt={`${integration.name} logo`}
                      className="h-8 object-contain"
                    />
                    <Badge
                      variant={integration.status === "Activo" ? "default" : "secondary"}
                      className={integration.status === "Activo" ? "bg-green-500" : ""}
                    >
                      {integration.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{integration.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm">{integration.description}</p>
                  <div className="space-y-2">
                    {integration.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
