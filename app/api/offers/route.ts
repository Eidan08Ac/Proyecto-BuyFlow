import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// GET /api/offers - list featured/discounted products
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: {
        OR: [
          { isFeatured: true },
          { comparePrice: { not: null } },
        ],
      },
      orderBy: { name: "asc" },
      include: { brand: true, category: true },
    })
    return NextResponse.json({ products })
  } catch (error) {
    console.error("Offers GET error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}
