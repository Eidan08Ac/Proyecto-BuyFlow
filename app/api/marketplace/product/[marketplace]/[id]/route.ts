import { type NextRequest, NextResponse } from "next/server"
import { MarketplaceAggregator } from "@/lib/marketplace-apis"

// ATRIBUTOS DE CALIDAD:
// - Seguridad: Validación de parámetros de entrada
// - Rendimiento: Caché de productos individuales
// - Mantenibilidad: Estructura de API consistente

export async function GET(request: NextRequest, { params }: { params: { marketplace: string; id: string } }) {
  try {
    const { marketplace, id } = params

    if (!marketplace || !id) {
      return NextResponse.json({ error: "Marketplace and product ID are required" }, { status: 400 })
    }

    const product = await MarketplaceAggregator.getProductById(marketplace, id)

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: product,
    })
  } catch (error) {
    console.error("Product fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
