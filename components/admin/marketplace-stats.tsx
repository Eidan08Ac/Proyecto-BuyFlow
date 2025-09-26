"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// ATRIBUTOS DE CALIDAD:
// - Usabilidad: Visualización clara de estadísticas por marketplace
// - Rendimiento: Gráficos optimizados con datos agregados
// - Escalabilidad: Estructura preparada para métricas adicionales

const data = [
  { name: "Amazon", productos: 450, ventas: 1200 },
  { name: "MercadoLibre", productos: 320, ventas: 890 },
  { name: "eBay", productos: 280, ventas: 650 },
  { name: "Shopee", productos: 380, ventas: 720 },
  { name: "Temu", productos: 220, ventas: 480 },
]

export function MarketplaceStats() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Estadísticas por Marketplace</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="productos" fill="hsl(var(--primary))" />
            <Bar dataKey="ventas" fill="hsl(var(--secondary))" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
