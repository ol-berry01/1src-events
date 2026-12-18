import { notFound } from 'next/navigation'
import Link from 'next/link'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth/server'

import { Button } from '@/components/ui/button'

const CheckInPage = async ( { params } : { params : Promise<{ token : string }> }) => {
  const session = await getSession()
  const user = session?.data?.user
  const { token } = await params

  const event = await prisma.event.findUnique( {
    where: {
      checkInToken: token
    },
    select: {
      id: true,
      title: true
    }
  } )

  if ( ! event ) {
    notFound()
  }

  if ( ! user ) {
    <Button
      asChild
    >
      <Link
        href={ `/auth/sign-in?redirectTo=/check-in/${ token }` }
      >
        Attendees must be a registered user to check-in
      </Link>
    </Button>
  }

  const attended = await prisma.eventAttendance.findFirst( {
    where: {
      eventId: event.id,
      OR: [
        { 
          userId: user?.id 
        },
        {
          emailNormalized: user?.email?.toLowerCase()
        }
      ]
    }
  } )

  return (
    <div>CheckInPage</div>
  )
}

export default CheckInPage