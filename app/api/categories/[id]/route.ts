import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// GET /api/categories/[id]
export async function GET(_request: Request, { params }: { params: { id: string } }) {
  try {
    const category = await prisma.category.findUnique({ where: { id: params.id } })
    if (!category) return NextResponse.json({ message: "Categoría no encontrada" }, { status: 404 })
    return NextResponse.json({ category })
  } catch (error) {
    console.error("Category GET error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}

// PATCH /api/categories/[id]
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const { name, description, parentId, imageUrl } = data as {
      name?: string
      description?: string | null
      parentId?: string | null
      imageUrl?: string | null
    }

    const updated = await prisma.category.update({
      where: { id: params.id },
      data: {
        ...(name !== undefined ? { name } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(parentId !== undefined ? { parentId } : {}),
        ...(imageUrl !== undefined ? { imageUrl } : {}),
      },
    })

    return NextResponse.json({ category: updated })
  } catch (error) {
    console.error("Category PATCH error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}

// DELETE /api/categories/[id]
export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.category.delete({ where: { id: params.id } })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Category DELETE error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}
