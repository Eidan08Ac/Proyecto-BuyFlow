import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// ATRIBUTOS DE CALIDAD:
// Usabilidad: Estadísticas claras que generan confianza
// Rendimiento: Componente ligero con datos estáticos optimizados
// Escalabilidad: Estructura reutilizable para diferentes métricas

const stats = [
  {
    value: "1,247",
    label: "Productos",
    description: "En nuestro catálogo",
    trend: "+12% este mes",
  },
  {
    value: "98.5%",
    label: "Satisfacción",
    description: "De nuestros clientes",
    trend: "Calificación promedio",
  },
  {
    value: "24/7",
    label: "Soporte",
    description: "Atención al cliente",
    trend: "Siempre disponible",
  },
  {
    value: "5+",
    label: "Marketplaces",
    description: "Integrados",
    trend: "Amazon, eBay, ML...",
  },
]

export function Stats() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Números que nos respaldan
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Confianza respaldada por resultados</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Miles de empresas confían en BuyFlow para gestionar sus operaciones de comercio electrónico
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-0 shadow-md">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="text-3xl lg:text-4xl font-bold text-primary">{stat.value}</div>
                  <div className="font-semibold text-lg">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                  <Badge variant="outline" className="text-xs">
                    {stat.trend}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
