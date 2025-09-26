import { MarketplaceStatus } from "@/components/admin/marketplace-status"
import { MarketplaceSync } from "@/components/admin/marketplace-sync"
import { MarketplaceStats } from "@/components/admin/marketplace-stats"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Dashboard claro para gestión de marketplaces
// - Mantenibilidad: Componentes modulares para cada funcionalidad
// - Escalabilidad: Estructura preparada para nuevos marketplaces

export default function MarketplacesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance">Gestión de Marketplaces</h1>
        <p className="text-muted-foreground">
          Administra las integraciones con Amazon, MercadoLibre, eBay, Shopee y Temu
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <MarketplaceStatus />
        <MarketplaceStats />
      </div>

      <MarketplaceSync />
    </div>
  )
}
