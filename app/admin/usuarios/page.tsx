import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { UsersTable } from "@/components/admin/users-table"
import { UserPlus, Search } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Seguridad: Gestión segura de usuarios con roles
// - Usabilidad: Interfaz clara para administración de usuarios
// - Escalabilidad: Tabla paginada para manejar muchos usuarios

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-balance">Gestión de Usuarios</h1>
          <p className="text-muted-foreground">Administra los usuarios de la plataforma BuyFlow</p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4 mr-2" />
          Agregar Usuario
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar usuarios..." className="pl-10" />
            </div>
            <Button variant="outline">Filtrar</Button>
          </div>
        </CardContent>
      </Card>

      <UsersTable />
    </div>
  )
}
