import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Zap, Shield, Globe } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// Usabilidad: Mensaje claro y llamadas a la acción prominentes
// Rendimiento: Imágenes optimizadas y carga progresiva
// Escalabilidad: Diseño adaptable a diferentes contenidos

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                <Zap className="w-3 h-3 mr-1" />
                Plataforma Profesional
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-balance">
                La plataforma completa para <span className="gradient-text">construir tu negocio</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
                Conecta múltiples marketplaces, gestiona inventario y escala tu negocio con la tecnología más avanzada
                del mercado.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/auth/register">
                  Comenzar Ahora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                <Link href="/demo">Ver Demo</Link>
              </Button>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Multi-Marketplace</h3>
                  <p className="text-sm text-muted-foreground">5+ plataformas integradas</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Seguro</h3>
                  <p className="text-sm text-muted-foreground">Encriptación avanzada</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Rápido</h3>
                  <p className="text-sm text-muted-foreground">Sincronización en tiempo real</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative z-10 bg-card rounded-2xl border shadow-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Panel de Control</h3>
                  <Badge variant="secondary">En Vivo</Badge>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-primary">1,247</div>
                    <div className="text-sm text-muted-foreground">Productos</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-chart-1">$24,891</div>
                    <div className="text-sm text-muted-foreground">Ventas</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-chart-2">156</div>
                    <div className="text-sm text-muted-foreground">Órdenes</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-chart-3">98.5%</div>
                    <div className="text-sm text-muted-foreground">Uptime</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>Amazon</span>
                    <Badge variant="secondary">Sincronizado</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>MercadoLibre</span>
                    <Badge variant="secondary">Sincronizado</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>eBay</span>
                    <Badge variant="secondary">Sincronizado</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-chart-1/20 rounded-2xl transform rotate-3 scale-105 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
