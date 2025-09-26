"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { RefreshCw, Download, Upload } from "lucide-react"
import { useState } from "react"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Controles intuitivos para sincronización
// - Rendimiento: Sincronización por lotes con progreso visual
// - Disponibilidad: Manejo de errores en sincronización

export function MarketplaceSync() {
  const [syncing, setSyncing] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleSync = async () => {
    setSyncing(true)
    setProgress(0)

    // Simulación de sincronización
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setSyncing(false)
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sincronización de Productos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <Button onClick={handleSync} disabled={syncing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? "animate-spin" : ""}`} />
            Sincronizar Todo
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Importar Productos
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Exportar Catálogo
          </Button>
        </div>

        {syncing && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Sincronizando productos...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 border rounded-lg">
            <h4 className="font-medium mb-2">Última Sincronización</h4>
            <p className="text-sm text-muted-foreground">Hace 2 horas - 1,247 productos actualizados</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-medium mb-2">Próxima Sincronización</h4>
            <p className="text-sm text-muted-foreground">En 4 horas - Programada automáticamente</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
