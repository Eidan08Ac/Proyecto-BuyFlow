import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// GET /api/products - list products
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { name: "asc" },
      include: { brand: true, category: true },
    })
    return NextResponse.json({ products })
  } catch (error) {
    console.error("Products GET error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}

// POST /api/products - create product
export async function POST(request: Request) {
  try {
    const data = await request.json()
    const {
      name,
      description,
      shortDescription,
      sku,
      price,
      comparePrice,
      categoryId,
      brandId,
      stockQuantity,
      isActive,
      isFeatured,
    } = data as any

    if (!name) return NextResponse.json({ message: "Nombre requerido" }, { status: 400 })

    const product = await prisma.product.create({
      data: {
        name,
        description: description ?? null,
        shortDescription: shortDescription ?? null,
        sku: sku ?? null,
        price: price ?? null,
        comparePrice: comparePrice ?? null,
        categoryId: categoryId ?? null,
        brandId: brandId ?? null,
        stockQuantity: stockQuantity ?? null,
        isActive: typeof isActive === "boolean" ? isActive : true,
        isFeatured: typeof isFeatured === "boolean" ? isFeatured : false,
      },
    })

    return NextResponse.json({ product }, { status: 201 })
  } catch (error) {
    console.error("Products POST error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}
