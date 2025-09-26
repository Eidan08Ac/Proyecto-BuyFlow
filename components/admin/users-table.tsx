import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Shield, User } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Seguridad: Visualización clara de roles y permisos
// - Usabilidad: Información de usuario organizada y accesible
// - Mantenibilidad: Componente modular para gestión de usuarios

const users = [
  {
    id: 1,
    name: "Juan Pérez",
    email: "juan@example.com",
    role: "customer",
    status: "active",
    orders: 12,
    joinDate: "2024-01-10",
  },
  {
    id: 2,
    name: "María García",
    email: "maria@example.com",
    role: "admin",
    status: "active",
    orders: 0,
    joinDate: "2023-12-15",
  },
  {
    id: 3,
    name: "Carlos López",
    email: "carlos@example.com",
    role: "customer",
    status: "inactive",
    orders: 5,
    joinDate: "2024-01-05",
  },
  {
    id: 4,
    name: "Ana Martínez",
    email: "ana@example.com",
    role: "customer",
    status: "active",
    orders: 8,
    joinDate: "2024-01-12",
  },
]

const statusColors = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-100 text-gray-800",
}

const roleColors = {
  admin: "bg-purple-100 text-purple-800",
  customer: "bg-blue-100 text-blue-800",
}

const statusLabels = {
  active: "Activo",
  inactive: "Inactivo",
}

const roleLabels = {
  admin: "Administrador",
  customer: "Cliente",
}

export function UsersTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Usuarios ({users.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Usuario</th>
                <th className="text-left p-2">Rol</th>
                <th className="text-left p-2">Estado</th>
                <th className="text-left p-2">Órdenes</th>
                <th className="text-left p-2">Fecha Registro</th>
                <th className="text-left p-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b hover:bg-accent/50">
                  <td className="p-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-2">
                    <Badge className={roleColors[user.role as keyof typeof roleColors]}>
                      {user.role === "admin" && <Shield className="h-3 w-3 mr-1" />}
                      {roleLabels[user.role as keyof typeof roleLabels]}
                    </Badge>
                  </td>
                  <td className="p-2">
                    <Badge className={statusColors[user.status as keyof typeof statusColors]}>
                      {statusLabels[user.status as keyof typeof statusLabels]}
                    </Badge>
                  </td>
                  <td className="p-2">{user.orders}</td>
                  <td className="p-2 text-muted-foreground">{user.joinDate}</td>
                  <td className="p-2">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
