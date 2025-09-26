import NextAuth from "next-auth"
import { authOptions } from "@/lib/auth"

// ATRIBUTOS DE CALIDAD:
// Seguridad: Configuración segura de NextAuth
// Compatibilidad: Soporte para App Router de Next.js 13+
// Mantenibilidad: Configuración centralizada reutilizable

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
