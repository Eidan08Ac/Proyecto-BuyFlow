import NextAuth, { DefaultSession } from "next-auth"

// Extend built-in types to include role and id on session.user

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: DefaultSession["user"] & {
      id: string
      role: "admin" | "customer"
    }
  }

  interface User {
    id: string
    role: "admin" | "customer"
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: "admin" | "customer"
  }
}
