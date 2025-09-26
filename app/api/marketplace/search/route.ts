import { type NextRequest, NextResponse } from "next/server"
import { MarketplaceAggregator } from "@/lib/marketplace-apis"

// ATRIBUTOS DE CALIDAD:
// - Rendimiento: API optimizada con caché y paginación
// - Escalabilidad: Búsqueda paralela en múltiples marketplaces
// - Disponibilidad: Manejo de errores y timeouts

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    if (!query) {
      return NextResponse.json({ error: "Query parameter is required" }, { status: 400 })
    }

    const products = await MarketplaceAggregator.searchAllMarketplaces(query, limit)

    return NextResponse.json({
      success: true,
      data: products,
      total: products.length,
      query,
    })
  } catch (error) {
    console.error("Marketplace search error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
