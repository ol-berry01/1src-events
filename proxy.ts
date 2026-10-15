import { NextRequest } from 'next/server'

export const proxy = async ( request : NextRequest ) => {
  const { auth } = await import( '@/lib/auth/server' )

  return auth.middleware( {
    loginUrl: '/auth/sign-in'
  } )( request )
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/events/:path*'
  ]
}
