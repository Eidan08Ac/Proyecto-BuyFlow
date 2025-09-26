import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

// ATRIBUTOS DE CALIDAD:
// Usabilidad: Footer completo con enlaces organizados y información de contacto
// Compatibilidad: Diseño responsivo que se adapta a diferentes pantallas
// Mantenibilidad: Estructura modular fácil de actualizar

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">B</span>
              </div>
              <span className="font-bold text-xl gradient-text">BuyFlow</span>
            </div>
            <p className="text-muted-foreground text-sm">
              La plataforma completa para gestionar tu negocio de comercio electrónico con integraciones a múltiples
              marketplaces.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Enlaces Rápidos</h3>
            <div className="space-y-2 text-sm">
              <Link href="/productos" className="block text-muted-foreground hover:text-primary transition-colors">
                Productos
              </Link>
              <Link href="/categorias" className="block text-muted-foreground hover:text-primary transition-colors">
                Categorías
              </Link>
              <Link href="/ofertas" className="block text-muted-foreground hover:text-primary transition-colors">
                Ofertas
              </Link>
              <Link href="/marcas" className="block text-muted-foreground hover:text-primary transition-colors">
                Marcas
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">Soporte</h3>
            <div className="space-y-2 text-sm">
              <Link href="/ayuda" className="block text-muted-foreground hover:text-primary transition-colors">
                Centro de Ayuda
              </Link>
              <Link href="/contacto" className="block text-muted-foreground hover:text-primary transition-colors">
                Contacto
              </Link>
              <Link href="/envios" className="block text-muted-foreground hover:text-primary transition-colors">
                Información de Envíos
              </Link>
              <Link href="/devoluciones" className="block text-muted-foreground hover:text-primary transition-colors">
                Devoluciones
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold">Newsletter</h3>
            <p className="text-muted-foreground text-sm">Suscríbete para recibir ofertas exclusivas y novedades.</p>
            <div className="space-y-2">
              <Input placeholder="Tu email" type="email" />
              <Button className="w-full" size="sm">
                Suscribirse
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-center space-x-3">
            <Mail className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium">Email</p>
              <p className="text-sm text-muted-foreground">contacto@buyflow.com</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Phone className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium">Teléfono</p>
              <p className="text-sm text-muted-foreground">+57 (1) 234-5678</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium">Dirección</p>
              <p className="text-sm text-muted-foreground">Bogotá, Colombia</p>
            </div>
          </div>
        </div>

        <Separator className="mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">© 2025 BuyFlow. Todos los derechos reservados.</div>
          <div className="flex space-x-6 text-sm">
            <Link href="/privacidad" className="text-muted-foreground hover:text-primary transition-colors">
              Política de Privacidad
            </Link>
            <Link href="/terminos" className="text-muted-foreground hover:text-primary transition-colors">
              Términos de Servicio
            </Link>
            <Link href="/cookies" className="text-muted-foreground hover:text-primary transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
