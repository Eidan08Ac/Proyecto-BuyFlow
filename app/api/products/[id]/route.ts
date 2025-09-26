import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// GET /api/products/[id]
export async function GET(_request: Request, { params }: { params: { id: string } }) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: { brand: true, category: true },
    })
    if (!product) return NextResponse.json({ message: "Producto no encontrado" }, { status: 404 })
    return NextResponse.json({ product })
  } catch (error) {
    console.error("Product GET error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}

// PATCH /api/products/[id]
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const updated = await prisma.product.update({
      where: { id: params.id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.description !== undefined ? { description: data.description } : {}),
        ...(data.shortDescription !== undefined ? { shortDescription: data.shortDescription } : {}),
        ...(data.sku !== undefined ? { sku: data.sku } : {}),
        ...(data.price !== undefined ? { price: data.price } : {}),
        ...(data.comparePrice !== undefined ? { comparePrice: data.comparePrice } : {}),
        ...(data.categoryId !== undefined ? { categoryId: data.categoryId } : {}),
        ...(data.brandId !== undefined ? { brandId: data.brandId } : {}),
        ...(data.stockQuantity !== undefined ? { stockQuantity: data.stockQuantity } : {}),
        ...(data.isActive !== undefined ? { isActive: data.isActive } : {}),
        ...(data.isFeatured !== undefined ? { isFeatured: data.isFeatured } : {}),
      },
    })
    return NextResponse.json({ product: updated })
  } catch (error) {
    console.error("Product PATCH error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}

// DELETE /api/products/[id]
export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.product.delete({ where: { id: params.id } })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Product DELETE error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}
