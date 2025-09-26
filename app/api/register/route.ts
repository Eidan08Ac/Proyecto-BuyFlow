import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import prisma from "@/lib/prisma"

// POST /api/register
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      firstName,
      lastName,
      email,
      password,
      phone,
      acceptTerms,
    }: {
      firstName: string
      lastName: string
      email: string
      password: string
      confirmPassword?: string
      phone?: string
      acceptTerms?: boolean
    } = body

    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json({ message: "Faltan campos obligatorios" }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ message: "La contraseña debe tener al menos 8 caracteres" }, { status: 400 })
    }

    if (acceptTerms === false) {
      return NextResponse.json({ message: "Debes aceptar los términos y condiciones" }, { status: 400 })
    }

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ message: "Ya existe un usuario con ese email" }, { status: 409 })
    }

    const hashed = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: hashed,
        firstName,
        lastName,
        phone: phone ?? null,
      },
      select: { id: true, email: true, firstName: true, lastName: true, role: true },
    })

    return NextResponse.json({ user }, { status: 201 })
  } catch (error) {
    console.error("Register error", error)
    return NextResponse.json({ message: "Error del servidor" }, { status: 500 })
  }
}
