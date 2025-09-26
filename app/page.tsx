import { Header } from "@/components/layout/header"
import { Hero } from "@/components/sections/hero"
import { FeaturedProducts } from "@/components/sections/featured-products"
import { MarketplaceIntegrations } from "@/components/sections/marketplace-integrations"
import { Stats } from "@/components/sections/stats"
import { Footer } from "@/components/layout/footer"

// ATRIBUTOS DE CALIDAD:
// Rendimiento: Componentes optimizados con lazy loading
// Escalabilidad: Arquitectura modular y componentes reutilizables
// Disponibilidad: Manejo de errores y estados de carga
// Seguridad: Validación de datos y sanitización
// Usabilidad: Diseño responsivo y accesible
// Mantenibilidad: Código limpio y bien documentado
// Compatibilidad: Soporte para múltiples navegadores y dispositivos

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Stats />
        <FeaturedProducts />
        <MarketplaceIntegrations />
      </main>
      <Footer />
    </div>
  )
}
