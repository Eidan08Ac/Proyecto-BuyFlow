"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, PlayCircle, ArrowRight, ShoppingCart, Settings, UploadCloud, BarChart } from "lucide-react"

export default function DemoPage() {
  const steps = [
    {
      title: "Conecta tus Marketplaces",
      desc: "Integra Amazon, MercadoLibre, eBay y más en minutos.",
      media: [
        { src: "/amazon-logo.png", alt: "Amazon" },
        { src: "/mercadolibre-logo.jpg", alt: "MercadoLibre" },
        { src: "/ebay-logo.jpg", alt: "eBay" },
      ],
      icon: <Settings className="h-5 w-5" />,
    },
    {
      title: "Carga tu Catálogo",
      desc: "Sube productos, imágenes y precios de forma masiva o individual.",
      media: [
        { src: "/modern-smartphone-with-premium-design.jpg", alt: "Producto 1" },
        { src: "/elegant-black-dress-fashion.jpg", alt: "Producto 2" },
        { src: "/comfortable-brown-leather-sofa.jpg", alt: "Producto 3" },
      ],
      icon: <UploadCloud className="h-5 w-5" />,
    },
    {
      title: "Gestiona pedidos y stock",
      desc: "Controla inventario y órdenes en tiempo real desde un solo lugar.",
      media: [
        { src: "/placeholder.jpg", alt: "Gestión" },
      ],
      icon: <ShoppingCart className="h-5 w-5" />,
    },
    {
      title: "Analiza tu rendimiento",
      desc: "Visualiza ventas, top productos y tendencias de mercado.",
      media: [
        { src: "/macbook.jpg", alt: "Dashboard" },
      ],
      icon: <BarChart className="h-5 w-5" />,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-muted/20">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col gap-3 items-start">
            <Badge variant="secondary" className="mb-1">Demo Guiada</Badge>
            <h1 className="text-3xl lg:text-4xl font-bold">Descubre cómo funciona BuyFlow</h1>
            <p className="text-muted-foreground max-w-2xl">
              Te presentamos un recorrido rápido por las principales funciones de la plataforma para que puedas
              empezar a vender cuanto antes.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Button asChild>
                <Link href="/auth/register">
                  Crear cuenta gratis
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/productos">Ver catálogo</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 grid gap-8">
        {steps.map((s, idx) => (
          <Card key={idx} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  {s.icon}
                </span>
                <CardTitle>{s.title}</CardTitle>
              </div>
              <Badge variant="secondary">Paso {idx + 1}</Badge>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <p className="text-muted-foreground">{s.desc}</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> Fácil de configurar</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> Interfaz intuitiva</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> Soporte multi-mercado</li>
                </ul>
                {idx === 0 && (
                  <div className="flex gap-3 pt-2">
                    {s.media.map((m) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={m.alt} src={m.src} alt={m.alt} className="h-10 w-auto rounded-md border" />
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3">
                {s.media.map((m) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={m.alt} src={m.src} alt={m.alt} className="h-28 w-full object-cover rounded-md border" />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        <Card>
          <CardContent className="py-8 text-center">
            <h2 className="text-2xl font-bold mb-2">¿Listo para empezar?</h2>
            <p className="text-muted-foreground mb-6">Crea tu cuenta en segundos y prueba todas las funciones.</p>
            <div className="flex items-center justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/auth/register">Comenzar Ahora</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/auth/login">Ya tengo una cuenta</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
