import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import type { NextAuthOptions } from 'next-auth'

import connectDB from '@/lib/db/connect'
import { UserModel } from '@/lib/db/models'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null
        await connectDB()
        const user = await UserModel.findOne({
          email: credentials.email.toLowerCase(),
        }).lean()
        if (!user || !user.password) return null
        const valid = await bcrypt.compare(credentials.password, user.password)
        if (!valid) return null
        return {
          id: (user._id as any).toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        } as any
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = (user as any).role
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
}

import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import bcrypt from 'bcryptjs'
import connectDB from '@/lib/db/connect'
import { UserModel } from '@/lib/db/models'

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null
        await connectDB()
        const user = await (UserModel as any).findOne({ email: credentials.email.toLowerCase() })
        if (!user || !user.password) return null
        const valid = await bcrypt.compare(credentials.password, user.password)
        if (!valid) return null
        return { id: user._id.toString(), email: user.email, name: user.name, role: user.role }
      },
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      // Ensure we have a role in DB so we can route coach vs client.
      if (!user?.email) return false

      await connectDB()
      const email = user.email.toLowerCase()

      let dbUser = await (UserModel as any).findOne({ email })
      if (!dbUser) {
        // For brand-new OAuth users, default to client (role can be changed later in Admin tooling).
        dbUser = await UserModel.create({ email, name: user.name ?? 'New User', role: 'client' })
      }

      return dbUser.role === 'coach' ? '/coach/dashboard' : '/portal/home'
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role
        token.id = (user as any).id
      }
      if (!token.role && token.email) {
        await connectDB()
        const dbUser = await (UserModel as any).findOne({ email: token.email })
        if (dbUser) {
          token.role = dbUser.role
          token.id = dbUser._id.toString()
        }
      }
      return token
    },
    async session({ session, token }) {
      if (token) { session.user.role = token.role as string; session.user.id = token.id as string }
      return session
    },
  },
  pages: { signIn: '/login' },
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
}

declare module 'next-auth' {
  interface Session {
    user: { id: string; email: string; name: string; image?: string; role: string }
  }
}
declare module 'next-auth/jwt' {
  interface JWT { role?: string; id?: string }
}