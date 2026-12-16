import { redirect } from 'next/navigation'
import { getSession, isAdmin } from '@/lib/auth/server'

const NewEventLayout = async ( { children } : { children: React.ReactNode } ) => {
  const session = await getSession()

  if ( ! session.data ) redirect( '/auth/sign-in' )
  if ( ! ( await isAdmin() ) ) redirect( '/dashboard' )

  return children
}

export default NewEventLayout
