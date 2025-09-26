"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, ChevronRight, CheckSquare, Square } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Category {
  id: string
  name: string
  description?: string | null
  imageUrl?: string | null
  parentId?: string | null
}

// Sugeridas para modo frontend (sin BD)
const SUGGESTED_CATEGORIES: Category[] = [
  {
    id: "cat-electronicos",
    name: "Electrónicos",
    description: "Tecnología, móviles y audio",
    imageUrl: "/modern-smartphone-with-premium-design.jpg",
    parentId: null,
  },
  {
    id: "cat-computadoras",
    name: "Computadoras",
    description: "Laptops y accesorios",
    imageUrl: "/sleek-ultrabook-laptop-silver.jpg",
    parentId: null,
  },
  {
    id: "cat-audio",
    name: "Audio",
    description: "Auriculares y parlantes",
    imageUrl: "/wireless-headphones-black-premium.jpg",
    parentId: null,
  },
  {
    id: "cat-hogar",
    name: "Hogar",
    description: "Muebles y decoración",
    imageUrl: "/comfortable-brown-leather-sofa.jpg",
    parentId: null,
  },
  {
    id: "cat-ropa",
    name: "Ropa",
    description: "Moda para todos",
    imageUrl: "/elegant-black-dress-fashion.jpg",
    parentId: null,
  },
  {
    id: "cat-vestidos",
    name: "Vestidos",
    description: "Vestidos para toda ocasión",
    imageUrl: "/elegant-black-dress-fashion.jpg",
    parentId: null,
  },
  {
    id: "cat-zapatos",
    name: "Zapatos",
    description: "Calzado deportivo y casual",
    imageUrl: "/placeholder.jpg",
    parentId: null,
  },
  {
    id: "cat-deportes",
    name: "Deportes",
    description: "Bicicletas y fitness",
    imageUrl: "/mountain-bike-red-sports.jpg",
    parentId: null,
  },
  {
    id: "cat-libros",
    name: "Libros",
    description: "Educación y entretenimiento",
    imageUrl: "/programming-book-cover-technology.jpg",
    parentId: null,
  },
  {
    id: "cat-accesorios",
    name: "Accesorios",
    description: "Gadgets y más",
    imageUrl: "/generic-wireless-earbuds.png",
    parentId: null,
  },
]

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [seeding, setSeeding] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        // Intento API (si existe), con fallback a sugeridas
        const res = await fetch("/api/categories")
        if (res.ok) {
          const data = await res.json()
          const fetched: Category[] = data.categories ?? []
          if (fetched.length > 0) {
            setCategories(fetched)
          } else {
            setCategories(SUGGESTED_CATEGORIES)
          }
        } else {
          setCategories(SUGGESTED_CATEGORIES)
        }
      } catch {
        setCategories(SUGGESTED_CATEGORIES)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const seedCategories = async () => {
    try {
      setSeeding(true)
      // En modo frontend, simplemente carga las sugeridas
      setCategories(SUGGESTED_CATEGORIES)
    } finally {
      setSeeding(false)
    }
  }

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin mr-2" /> Cargando categorías...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-muted/20">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Categorías</h1>
          <p className="text-muted-foreground">
            Explora y selecciona varias categorías del catálogo
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {categories.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-xl font-semibold mb-2">Aún no hay categorías</h2>
            <p className="text-muted-foreground mb-6">
              Puedes cargar un conjunto de categorías sugeridas para empezar.
            </p>
            <Button onClick={seedCategories} disabled={seeding}>
              {seeding ? (
                <span className="inline-flex items-center">
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Cargando...
                </span>
              ) : (
                "Cargar categorías sugeridas"
              )}
            </Button>
          </div>
        ) : (
          <>
            {/* grid de categorías */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {categories.map((cat) => {
                const isSelected = selectedCategories.includes(cat.id)
                return (
                  <div
                    key={cat.id}
                    onClick={() => toggleCategory(cat.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        toggleCategory(cat.id)
                      }
                    }}
                  >
                    <Card
                      className={`group border-0 shadow-md hover:shadow-xl transition-all duration-300 ${
                        isSelected ? "ring-2 ring-primary" : ""
                      }`}
                    >
                      <CardContent className="p-0">
                        <div className="relative h-44 w-full overflow-hidden rounded-t-lg bg-muted">
                          {cat.imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={cat.imageUrl}
                              alt={cat.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src="/placeholder.jpg"
                                alt="placeholder"
                                className="w-16 h-16 opacity-70"
                              />
                            </div>
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                          <div className="absolute top-3 right-3">
                            {isSelected ? (
                              <CheckSquare className="h-6 w-6 text-white drop-shadow" />
                            ) : (
                              <Square className="h-6 w-6 text-white/80 drop-shadow" />
                            )}
                          </div>

                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                            <span className="text-white font-semibold drop-shadow-sm line-clamp-1">
                              {cat.name}
                            </span>
                            <span className="text-xs bg-white/90 text-foreground rounded-full px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              Explorar
                            </span>
                          </div>
                        </div>

                        <div className="p-4">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">{cat.name}</h3>
                            {cat.parentId && (
                              <Badge variant="outline">Subcategoría</Badge>
                            )}
                          </div>
                          {cat.description && (
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                              {cat.description}
                            </p>
                          )}
                          <Link
                            href={`/productos?category=${encodeURIComponent(cat.name)}`}
                            className="mt-3 inline-flex items-center text-sm text-primary hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Ver productos <ChevronRight className="h-4 w-4 ml-1" />
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )
              })}
            </div>

            {/* sección con las seleccionadas */}
            {selectedCategories.length > 0 && (
              <div className="mt-8 p-4 border rounded-lg bg-muted/40">
                <h2 className="font-semibold mb-2">
                  Categorías seleccionadas:
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {categories
                    .filter((c) => selectedCategories.includes(c.id))
                    .map((c) => (
                      <li
                        key={c.id}
                        className="px-3 py-1 bg-primary text-white rounded-full text-sm"
                      >
                        {c.name}
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}