"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ProductGrid } from "@/components/products/product-grid"
import { ProductFilters } from "@/components/products/product-filters"
import { ProductSort } from "@/components/products/product-sort"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// Usabilidad: Interfaz intuitiva con filtros y búsqueda avanzada
// Rendimiento: Paginación y carga optimizada de productos
// Escalabilidad: Arquitectura preparada para miles de productos

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({})
  const [sortBy, setSortBy] = useState("featured")
  const [showFilters, setShowFilters] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Prefill from URL: ?search=... & ?category=...
  useEffect(() => {
    setMounted(true)
    const search = searchParams.get("search") || ""
    const category = searchParams.get("category")
    const newFilters: Record<string, string[]> = {}
    if (category) newFilters["category"] = [category]
    setSelectedFilters(newFilters)
    setSearchQuery(search)
  }, [searchParams])

  const handleFilterChange = (category: string, value: string, checked: boolean) => {
    setSelectedFilters((prev) => {
      const current = prev[category] || []
      if (checked) {
        return { ...prev, [category]: [...current, value] }
      } else {
        return { ...prev, [category]: current.filter((v) => v !== value) }
      }
    })
  }

  const clearFilter = (category: string, value: string) => {
    handleFilterChange(category, value, false)
  }

  const clearAllFilters = () => {
    setSelectedFilters({})
    setSearchQuery("")
  }

  const activeFiltersCount = Object.values(selectedFilters).flat().length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-muted/20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-2">Catálogo de Productos</h1>
              <p className="text-muted-foreground">Descubre miles de productos de las mejores marcas y marketplaces</p>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <ProductFilters selectedFilters={selectedFilters} onFilterChange={handleFilterChange} />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Mobile Filter Toggle & Sort */}
            <div className="flex items-center justify-between mb-6">
              <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
                {mounted && activeFiltersCount > 0 && (
                  <Badge className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>

              <ProductSort value={sortBy} onChange={setSortBy} />
            </div>

            {/* Active Filters */}
            {activeFiltersCount > 0 && (
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-medium">Filtros activos:</span>
                  <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-xs h-6 px-2">
                    Limpiar todo
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(selectedFilters).map(([category, values]) =>
                    values.map((value) => (
                      <Badge
                        key={`${category}-${value}`}
                        variant="secondary"
                        className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => clearFilter(category, value)}
                      >
                        {value}
                        <X className="h-3 w-3 ml-1" />
                      </Badge>
                    )),
                  )}
                </div>
              </div>
            )}

            {/* Mobile Filters */}
            {showFilters && (
              <div className="lg:hidden mb-6 p-4 border rounded-lg bg-card">
                <ProductFilters selectedFilters={selectedFilters} onFilterChange={handleFilterChange} />
              </div>
            )}

            {/* Product Grid */}
            <ProductGrid searchQuery={searchQuery} filters={selectedFilters} sortBy={sortBy} />
          </main>
        </div>
      </div>
    </div>
  )
}
