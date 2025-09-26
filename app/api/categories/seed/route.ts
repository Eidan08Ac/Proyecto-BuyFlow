import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

// POST /api/categories/seed - create suggested ecommerce categories with images
export async function POST() {
  try {
    const suggestions = [
      { name: "Electrónicos", description: "Tecnología, móviles y audio", imageUrl: "/modern-smartphone-with-premium-design.jpg" },
      { name: "Computadoras", description: "Laptops y accesorios", imageUrl: "/sleek-ultrabook-laptop-silver.jpg" },
      { name: "Audio", description: "Auriculares y parlantes", imageUrl: "/wireless-headphones-black-premium.jpg" },
      { name: "Hogar", description: "Muebles y decoración", imageUrl: "/comfortable-brown-leather-sofa.jpg" },
      { name: "Ropa", description: "Moda para todos", imageUrl: "/elegant-black-dress-fashion.jpg" },
      { name: "Vestidos", description: "Vestidos para toda ocasión", imageUrl: "/elegant-black-dress-fashion.jpg" },
      { name: "Zapatos", description: "Calzado deportivo y casual", imageUrl: "/placeholder.jpg" },
      { name: "Deportes", description: "Bicicletas y fitness", imageUrl: "/mountain-bike-red-sports.jpg" },
      { name: "Libros", description: "Educación y entretenimiento", imageUrl: "/programming-book-cover-technology.jpg" },
      { name: "Accesorios", description: "Gadgets y más", imageUrl: "/generic-wireless-earbuds.png" },
    ]

    const result = await prisma.category.createMany({
      data: suggestions.map((c) => ({
        name: c.name,
        description: c.description ?? null,
        imageUrl: c.imageUrl ?? null,
      })),
      skipDuplicates: true,
    })

    return NextResponse.json({ ok: true, createdCount: result.count })
  } catch (error) {
    console.error("Categories SEED error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}
