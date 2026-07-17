// pages/api/auth/[...nextauth].js
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from './firebase'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        const { email, password } = credentials

        try {
          const userCredential = await signInWithEmailAndPassword(auth, email, password)
          const user = userCredential.user

          if (user) {
            return {
              id: user.uid,
              email: user.email,
              name: user.displayName || user.email
            }
          }
          return null
        } catch (error) {
          console.error('Firebase Auth Error:', error.code, error.message)
          throw new Error(error.message)
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60
  },
  pages: {
    signIn: '/login'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.name = user.name
        token.email = user.email
        token.uid = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.name = token.name
        session.user.email = token.email
        session.user.uid = token.uid
      }
      return session
    }
  }
}

export default NextAuth(authOptions)
