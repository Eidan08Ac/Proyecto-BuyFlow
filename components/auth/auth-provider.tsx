"use client"

import type React from "react"

import { SessionProvider } from "next-auth/react"
import type { Session } from "next-auth"

// ATRIBUTOS DE CALIDAD:
// Escalabilidad: Proveedor de contexto para toda la aplicación
// Mantenibilidad: Componente reutilizable para manejo de sesiones
// Rendimiento: Optimización de re-renders con SessionProvider

interface AuthProviderProps {
  children: React.ReactNode
  session?: Session | null
}

export function AuthProvider({ children, session }: AuthProviderProps) {
  return <SessionProvider session={session}>{children}</SessionProvider>
}
