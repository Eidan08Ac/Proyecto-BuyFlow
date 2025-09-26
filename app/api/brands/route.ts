import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// GET /api/brands - list brands
export async function GET() {
  try {
    const brands = await prisma.brand.findMany({ orderBy: { name: "asc" } })
    return NextResponse.json({ brands })
  } catch (error) {
    console.error("Brands GET error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}

// POST /api/brands - create brand
export async function POST(request: Request) {
  try {
    const data = await request.json()
    const { name, description, logoUrl, websiteUrl } = data as {
      name: string
      description?: string
      logoUrl?: string
      websiteUrl?: string
    }

    if (!name) return NextResponse.json({ message: "Nombre requerido" }, { status: 400 })

    const brand = await prisma.brand.create({
      data: {
        name,
        description: description ?? null,
        logoUrl: logoUrl ?? null,
        websiteUrl: websiteUrl ?? null,
      },
    })

    return NextResponse.json({ brand }, { status: 201 })
  } catch (error) {
    console.error("Brands POST error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}
