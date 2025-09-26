import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ProductsTable } from "@/components/admin/products-table"
import { Plus, Search } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Interfaz intuitiva para gestión de productos
// - Escalabilidad: Tabla paginada para manejar grandes volúmenes
// - Mantenibilidad: Componentes modulares y reutilizables

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-balance">Gestión de Productos</h1>
          <p className="text-muted-foreground">Administra el catálogo de productos de BuyFlow</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Agregar Producto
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
              <Input placeholder="Buscar productos..." className="pl-10" />
            </div>
            <Button variant="outline">Filtrar</Button>
          </div>
        </CardContent>
      </Card>

      <ProductsTable />
    </div>
  )
}
