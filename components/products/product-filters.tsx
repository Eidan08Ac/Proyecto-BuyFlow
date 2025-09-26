"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

// ATRIBUTOS DE CALIDAD:
// Usabilidad: Filtros organizados y fáciles de usar
// Escalabilidad: Estructura extensible para nuevos tipos de filtros
// Mantenibilidad: Componente reutilizable y bien estructurado

interface ProductFiltersProps {
  selectedFilters: Record<string, string[]>
  onFilterChange: (category: string, value: string, checked: boolean) => void
}

const filterOptions = {
  category: [
    { value: "Electrónicos", label: "Electrónicos", count: 156 },
    { value: "Ropa", label: "Ropa y Moda", count: 234 },
    { value: "Hogar", label: "Hogar y Jardín", count: 89 },
    { value: "Deportes", label: "Deportes", count: 67 },
    { value: "Libros", label: "Libros", count: 45 },
  ],
  brand: [
    { value: "TechFlow", label: "TechFlow", count: 78 },
    { value: "StyleMax", label: "StyleMax", count: 92 },
    { value: "HomeComfort", label: "HomeComfort", count: 34 },
    { value: "SportsPro", label: "SportsPro", count: 56 },
    { value: "BookWorld", label: "BookWorld", count: 23 },
  ],
  price: [
    { value: "0-50", label: "Menos de $50", count: 123 },
    { value: "50-100", label: "$50 - $100", count: 89 },
    { value: "100-500", label: "$100 - $500", count: 156 },
    { value: "500-1000", label: "$500 - $1,000", count: 67 },
    { value: "1000", label: "Más de $1,000", count: 34 },
  ],
  rating: [
    { value: "4", label: "4+ estrellas", count: 234 },
    { value: "3", label: "3+ estrellas", count: 345 },
    { value: "2", label: "2+ estrellas", count: 456 },
    { value: "1", label: "1+ estrellas", count: 567 },
  ],
  availability: [
    { value: "inStock", label: "En stock", count: 432 },
    { value: "outOfStock", label: "Agotado", count: 23 },
  ],
}

export function ProductFilters({ selectedFilters, onFilterChange }: ProductFiltersProps) {
  const isChecked = (category: string, value: string) => {
    return selectedFilters[category]?.includes(value) || false
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-lg mb-4">Filtros</h3>
      </div>

      {/* Categorías */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Categorías</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {filterOptions.category.map((option) => (
            <div key={option.value} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${option.value}`}
                  checked={isChecked("category", option.value)}
                  onCheckedChange={(checked) => onFilterChange("category", option.value, checked as boolean)}
                />
                <Label htmlFor={`category-${option.value}`} className="text-sm font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
              <Badge variant="secondary" className="text-xs">
                {option.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Marcas */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Marcas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {filterOptions.brand.map((option) => (
            <div key={option.value} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`brand-${option.value}`}
                  checked={isChecked("brand", option.value)}
                  onCheckedChange={(checked) => onFilterChange("brand", option.value, checked as boolean)}
                />
                <Label htmlFor={`brand-${option.value}`} className="text-sm font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
              <Badge variant="secondary" className="text-xs">
                {option.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Precio */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Precio</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {filterOptions.price.map((option) => (
            <div key={option.value} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`price-${option.value}`}
                  checked={isChecked("price", option.value)}
                  onCheckedChange={(checked) => onFilterChange("price", option.value, checked as boolean)}
                />
                <Label htmlFor={`price-${option.value}`} className="text-sm font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
              <Badge variant="secondary" className="text-xs">
                {option.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Calificación */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Calificación</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {filterOptions.rating.map((option) => (
            <div key={option.value} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`rating-${option.value}`}
                  checked={isChecked("rating", option.value)}
                  onCheckedChange={(checked) => onFilterChange("rating", option.value, checked as boolean)}
                />
                <Label htmlFor={`rating-${option.value}`} className="text-sm font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
              <Badge variant="secondary" className="text-xs">
                {option.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Disponibilidad */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Disponibilidad</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {filterOptions.availability.map((option) => (
            <div key={option.value} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`availability-${option.value}`}
                  checked={isChecked("availability", option.value)}
                  onCheckedChange={(checked) => onFilterChange("availability", option.value, checked as boolean)}
                />
                <Label htmlFor={`availability-${option.value}`} className="text-sm font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
              <Badge variant="secondary" className="text-xs">
                {option.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
