import { DefaultSession } from 'next-auth'
import { Role } from '@/types'

// Module augmentation — extends NextAuth's built-in types
// without modifying their source
declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      role: Role
    } & DefaultSession['user']
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    role: Role
  }
}