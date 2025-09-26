"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Package, Truck, Mail, ArrowRight } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// Usabilidad: Página de confirmación clara con próximos pasos
// Seguridad: Validación del número de orden
// Mantenibilidad: Componente reutilizable para diferentes tipos de confirmación

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get("order")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simular carga de datos de la orden
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Confirmando tu pedido...</p>
        </div>
      </div>
    )
  }

  if (!orderNumber) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Orden no encontrada</h1>
          <Button asChild>
            <Link href="/productos">Continuar Comprando</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>

          {/* Success Message */}
          <div className="space-y-4">
            <h1 className="text-3xl lg:text-4xl font-bold">¡Pedido Confirmado!</h1>
            <p className="text-xl text-muted-foreground">Tu compra ha sido procesada exitosamente</p>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-muted-foreground">Número de orden:</span>
              <Badge variant="secondary" className="text-lg px-3 py-1">
                {orderNumber}
              </Badge>
            </div>
          </div>

          {/* Order Details Card */}
          <Card className="text-left">
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-4">¿Qué sigue?</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">Confirmación por Email</h4>
                        <p className="text-sm text-muted-foreground">
                          Te hemos enviado un email con los detalles de tu pedido y el recibo de compra.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <Package className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">Preparación del Pedido</h4>
                        <p className="text-sm text-muted-foreground">
                          Nuestro equipo comenzará a preparar tu pedido en las próximas 24 horas.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <Truck className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">Envío y Entrega</h4>
                        <p className="text-sm text-muted-foreground">
                          Te notificaremos cuando tu pedido sea enviado con información de seguimiento.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <h4 className="font-medium mb-2">Tiempo estimado de entrega</h4>
                  <p className="text-sm text-muted-foreground">3-5 días hábiles para envíos nacionales</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/dashboard/orders">
                Ver Mis Pedidos
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/productos">Continuar Comprando</Link>
            </Button>
          </div>

          {/* Support */}
          <div className="text-center pt-8 border-t">
            <p className="text-muted-foreground mb-2">¿Necesitas ayuda con tu pedido?</p>
            <Button variant="ghost" asChild>
              <Link href="/contacto">Contactar Soporte</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
