import { redirect } from 'next/navigation'

import { getSession } from '@/lib/auth/server'
import DashboardContent from '@/components/DashboardContent'

const DashboardPage = async () => {
  const session = await getSession()

  if ( ! session.data ) {
    redirect( '/auth/sign-in')
  }

  return (
    <DashboardContent 
      userId={ session.data.user.id }
    />
  )
}

export default DashboardPage