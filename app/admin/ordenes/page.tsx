import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { OrdersTable } from "@/components/admin/orders-table"
import { Search, Download } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Gestión eficiente de órdenes con filtros
// - Escalabilidad: Tabla optimizada para grandes volúmenes
// - Mantenibilidad: Componentes modulares y reutilizables

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-balance">Gestión de Órdenes</h1>
          <p className="text-muted-foreground">Administra todas las órdenes de la plataforma</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Exportar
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
              <Input placeholder="Buscar órdenes..." className="pl-10" />
            </div>
            <Button variant="outline">Filtrar por Estado</Button>
            <Button variant="outline">Filtrar por Fecha</Button>
          </div>
        </CardContent>
      </Card>

      <OrdersTable />
    </div>
  )
}
