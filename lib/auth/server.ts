import { createNeonAuth } from '@neondatabase/auth/next/server'

const auth = createNeonAuth( {
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: {
    secret: process.env.NEON_AUTH_COOKIE_SECRET!,
  },
} )

const getSession = () => {
  return auth.getSession()
}

const isAdmin = async () => {}

export { auth, getSession, isAdmin }
