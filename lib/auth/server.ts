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

const isAdmin = async () => {
  const session = await getSession()

  return session?.data?.user?.role === 'admin'
}

export { auth, getSession, isAdmin }
