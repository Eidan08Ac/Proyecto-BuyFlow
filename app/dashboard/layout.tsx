import type React from "react"
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"

// ATRIBUTOS DE CALIDAD:
// - Seguridad: Verificación de autenticación en el layout
// - Usabilidad: Navegación consistente en todas las páginas del dashboard
// - Mantenibilidad: Layout reutilizable para todas las páginas de usuario

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/auth/login")
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
