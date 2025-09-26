"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Menu, X, Heart, Bell, LogOut } from "lucide-react"
import { UserMenu } from "@/components/auth/user-menu"
import { CartButton } from "@/components/cart/cart-button"
import { CartSidebar } from "@/components/cart/cart-sidebar"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"

export function Header() {
  const { data: session } = useSession()
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [etaDate, setEtaDate] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [mobileSearch, setMobileSearch] = useState("")

  // Evitar desajustes de hidratación calculando la fecha en el cliente tras el montaje
  useEffect(() => {
    setMounted(true)
    const d = new Date()
    d.setDate(d.getDate() + 3)
    setEtaDate(
      d.toLocaleDateString("es-ES", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    )
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">B</span>
              </div>
              <span className="font-bold text-xl gradient-text">BuyFlow</span>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar productos, marcas, categorías..."
                  className="pl-10 pr-4 w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const q = searchTerm.trim()
                      router.push(q ? `/productos?search=${encodeURIComponent(q)}` : "/productos")
                    }
                  }}
                  aria-label="Buscar"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4">
              <Link href="/productos" className="text-sm font-medium hover:text-primary transition-colors">
                Productos
              </Link>
              <Link href="/categorias" className="text-sm font-medium hover:text-primary transition-colors">
                Categorías
              </Link>
              <Link href="/ofertas" className="text-sm font-medium hover:text-primary transition-colors">
                Ofertas
              </Link>
            </nav>

            {/* User Actions */}
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="md:hidden">
                <Search className="h-5 w-5" />
              </Button>

              {/* Notifications */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  onClick={() => setShowNotifications((v) => !v)}
                  aria-label="Notificaciones"
                  aria-expanded={showNotifications}
                  aria-haspopup="dialog"
                >
                  <Bell className="h-5 w-5" />
                  {mounted && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                      1
                    </Badge>
                  )}
                </Button>

                {mounted && showNotifications && (
                  <div
                    role="dialog"
                    aria-label="Notificaciones"
                    className="absolute right-0 mt-2 w-80 rounded-lg border bg-popover shadow-lg z-50"
                  >
                    <div className="p-3 border-b">
                      <p className="text-sm font-semibold">Notificaciones</p>
                    </div>
                    <div className="p-3">
                      <div className="flex items-start gap-3">
                        {/* Icono BuyFlow */}
                        <div className="h-9 w-9 rounded-md bg-primary flex items-center justify-center shrink-0">
                          <span className="text-primary-foreground font-bold">B</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm leading-snug">
                            <span className="font-medium">¡Gracias por tu compra!</span> Tu envío llegará el día {" "}
                            <span className="font-medium">{etaDate}</span>.
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">Tipo: Notificación</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 border-t flex items-center justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => setShowNotifications(false)}>
                        Cerrar
                      </Button>
                      <Button asChild size="sm">
                        <Link href="/dashboard/notifications">Ver todas</Link>
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Shopping Cart */}
              <CartButton />

              {/* User Menu */}
              <UserMenu />

              {/* Logout icon (solo cuando hay sesión) */}
              {session && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Cerrar sesión"
                  title="Cerrar sesión"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              )}

              {/* Mobile Menu Toggle */}
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar productos..."
                className="pl-10 pr-4 w-full"
                value={mobileSearch}
                onChange={(e) => setMobileSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const q = mobileSearch.trim()
                    router.push(q ? `/productos?search=${encodeURIComponent(q)}` : "/productos")
                    setIsMenuOpen(false)
                  }
                }}
                aria-label="Buscar en móvil"
              />
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t py-4">
              <nav className="flex flex-col space-y-4">
                <Link
                  href="/productos"
                  className="text-sm font-medium hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Productos
                </Link>
                <Link
                  href="/categorias"
                  className="text-sm font-medium hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Categorías
                </Link>
                <Link
                  href="/ofertas"
                  className="text-sm font-medium hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Ofertas
                </Link>
                <div className="pt-4 border-t">
                  <Button className="w-full mb-2">Iniciar Sesión</Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Registrarse
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      <CartSidebar />
    </>
  )
}
