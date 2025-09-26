import { MarketplaceSearch } from "@/components/sections/marketplace-search"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Página dedicada para búsqueda en marketplaces
// - Escalabilidad: Estructura preparada para filtros avanzados
// - SEO: Optimizada para motores de búsqueda

export default function MarketplacePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-balance mb-4">Buscar en Múltiples Marketplaces</h1>
        <p className="text-lg text-muted-foreground">
          Encuentra los mejores productos de Amazon, MercadoLibre, eBay, Shopee y Temu en un solo lugar
        </p>
      </div>

      <MarketplaceSearch />
    </div>
  )
}
