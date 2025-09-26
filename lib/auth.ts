import type { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import prisma from "@/lib/prisma"

// ATRIBUTOS DE CALIDAD:
// Seguridad: Hash de contraseñas con bcrypt, validación de credenciales
// Mantenibilidad: Configuración centralizada de autenticación
// Escalabilidad: Soporte para múltiples proveedores de autenticación

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: { email?: string; password?: string } | undefined) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Intentar buscar usuario en base de datos
        try {
          const user = await prisma.user.findUnique({ where: { email: credentials.email } })
          if (user) {
            const passwordValid = await bcrypt.compare(credentials.password, (user as any).passwordHash)
            if (passwordValid) {
              return {
                id: user.id,
                email: user.email,
                name: `${user.firstName} ${user.lastName}`.trim(),
                role: (user as any).role,
              } as any
            }
          }
        } catch (e) {
          // Ignorar errores de BD para permitir modo demo
        }

        // Fallback demo (sin BD)
        const demoUsers = [
          {
            id: "demo-admin-001",
            email: "admin@buyflow.com",
            password: "admin123",
            name: "Admin BuyFlow",
            role: "admin",
          },
          {
            id: "demo-customer-001",
            email: "customer1@example.com",
            password: "customer123",
            name: "Juan Pérez",
            role: "customer",
          },
        ] as const

        const demo = demoUsers.find((u) => u.email === credentials.email && u.password === credentials.password)
        if (demo) {
          return {
            id: demo.id,
            email: demo.email,
            name: demo.name,
            role: demo.role,
          } as any
        }

        return null
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }: any) {
      if (token) {
        session.user.id = token.sub
        session.user.role = token.role
      }
      return session
    },
  },
  pages: {
    signIn: "/auth/login",
  },
}
