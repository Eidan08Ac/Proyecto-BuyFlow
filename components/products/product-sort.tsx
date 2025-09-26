"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// ATRIBUTOS DE CALIDAD:
// Usabilidad: Opciones de ordenamiento claras y útiles
// Rendimiento: Ordenamiento optimizado en el cliente
// Mantenibilidad: Componente simple y reutilizable

interface ProductSortProps {
  value: string
  onChange: (value: string) => void
}

const sortOptions = [
  { value: "featured", label: "Destacados" },
  { value: "newest", label: "Más recientes" },
  { value: "price-low", label: "Precio: menor a mayor" },
  { value: "price-high", label: "Precio: mayor a menor" },
  { value: "rating", label: "Mejor calificados" },
  { value: "reviews", label: "Más reseñas" },
]

export function ProductSort({ value, onChange }: ProductSortProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm font-medium whitespace-nowrap">Ordenar por:</span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
