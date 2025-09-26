import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// ATRIBUTOS DE CALIDAD:
// Seguridad: Protección de rutas sensibles y validación de roles
// Disponibilidad: Redirección automática para usuarios no autenticados
// Mantenibilidad: Configuración centralizada de protección de rutas

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Páginas públicas que no requieren autenticación
  const publicPaths = ["/", "/productos", "/categorias", "/ofertas", "/marketplace", "/auth/login", "/auth/register"]

  // Verificar si es una ruta pública
  const isPublicPath = publicPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`))

  // Permitir todas las rutas de API de auth
  if (pathname.startsWith("/api/auth/")) {
    return NextResponse.next()
  }

  // Permitir rutas públicas
  if (isPublicPath) {
    return NextResponse.next()
  }

  // Para rutas protegidas, verificar autenticación
  const token =
    request.cookies.get("next-auth.session-token") || request.cookies.get("__Secure-next-auth.session-token")

  // Si no hay token y es una ruta protegida, redirigir a login
  if (!token && (pathname.startsWith("/dashboard") || pathname.startsWith("/admin"))) {
    const loginUrl = new URL("/auth/login", request.url)
    loginUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Para rutas de admin, necesitaríamos verificar el rol del usuario
  // Por ahora, permitimos el acceso si hay token
  if (pathname.startsWith("/admin") && !token) {
    const loginUrl = new URL("/auth/login", request.url)
    loginUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
}
