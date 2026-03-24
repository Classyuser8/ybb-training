import 'next-auth'
import 'next-auth/jwt'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      role: 'coach' | 'client'
    }
  }

  interface User {
    role: 'coach' | 'client'
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    role: 'coach' | 'client'
  }
}
