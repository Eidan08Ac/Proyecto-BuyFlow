import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// GET /api/brands/[id]
export async function GET(_request: Request, { params }: { params: { id: string } }) {
  try {
    const brand = await prisma.brand.findUnique({ where: { id: params.id } })
    if (!brand) return NextResponse.json({ message: "Marca no encontrada" }, { status: 404 })
    return NextResponse.json({ brand })
  } catch (error) {
    console.error("Brand GET error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}

// PATCH /api/brands/[id]
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const { name, description, logoUrl, websiteUrl } = data as {
      name?: string
      description?: string | null
      logoUrl?: string | null
      websiteUrl?: string | null
    }

    const updated = await prisma.brand.update({
      where: { id: params.id },
      data: {
        ...(name !== undefined ? { name } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(logoUrl !== undefined ? { logoUrl } : {}),
        ...(websiteUrl !== undefined ? { websiteUrl } : {}),
      },
    })

    return NextResponse.json({ brand: updated })
  } catch (error) {
    console.error("Brand PATCH error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}

// DELETE /api/brands/[id]
export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.brand.delete({ where: { id: params.id } })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Brand DELETE error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}
