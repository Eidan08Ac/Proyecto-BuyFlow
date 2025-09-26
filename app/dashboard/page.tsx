import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProfileStats } from "@/components/dashboard/profile-stats"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { Edit, MapPin, CreditCard } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Dashboard intuitivo con información relevante del usuario
// - Rendimiento: Componentes optimizados con lazy loading
// - Escalabilidad: Estructura modular para agregar más widgets

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance">Mi Perfil</h1>
        <p className="text-muted-foreground">Gestiona tu información personal y preferencias</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          {/* Información Personal */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Información Personal</CardTitle>
              <Button size="sm" variant="outline">
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Nombre Completo</label>
                  <p className="font-medium">{session?.user?.name || "No especificado"}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <p className="font-medium">{session?.user?.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Teléfono</label>
                  <p className="font-medium">+1 (555) 123-4567</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Fecha de Registro</label>
                  <p className="font-medium">15 de Enero, 2024</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Direcciones */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Direcciones de Envío</CardTitle>
              <Button size="sm" variant="outline">
                <MapPin className="h-4 w-4 mr-2" />
                Agregar Dirección
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Casa</p>
                      <p className="text-sm text-muted-foreground">123 Main Street, Ciudad, Estado 12345</p>
                    </div>
                    <Badge>Principal</Badge>
                  </div>
                </div>
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Oficina</p>
                      <p className="text-sm text-muted-foreground">456 Business Ave, Ciudad, Estado 67890</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Métodos de Pago */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Métodos de Pago</CardTitle>
              <Button size="sm" variant="outline">
                <CreditCard className="h-4 w-4 mr-2" />
                Agregar Tarjeta
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-6 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                        VISA
                      </div>
                      <div>
                        <p className="font-medium">•••• •••• •••• 4242</p>
                        <p className="text-sm text-muted-foreground">Expira 12/26</p>
                      </div>
                    </div>
                    <Badge>Principal</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <ProfileStats />
          <QuickActions />
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
