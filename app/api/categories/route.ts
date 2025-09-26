import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// GET /api/categories - list categories
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    })
    return NextResponse.json({ categories })
  } catch (error) {
    console.error("Categories GET error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}

// POST /api/categories - create category
export async function POST(request: Request) {
  try {
    const data = await request.json()
    const { name, description, parentId, imageUrl } = data as {
      name: string
      description?: string
      parentId?: string | null
      imageUrl?: string | null
    }

    if (!name) return NextResponse.json({ message: "Nombre requerido" }, { status: 400 })

    const category = await prisma.category.create({
      data: { name, description: description ?? null, parentId: parentId ?? null, imageUrl: imageUrl ?? null },
    })

    return NextResponse.json({ category }, { status: 201 })
  } catch (error) {
    console.error("Categories POST error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}
