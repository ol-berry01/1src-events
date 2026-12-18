import { notFound } from 'next/navigation'
import Link from 'next/link'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth/server'
import { checkInAction } from '@/lib/actions/events'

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
    <div>
      <h1 className="text-2xl font-semibold">
        { event.title }
      </h1>

      { 
        attended ?
        (
          <>
            <p>
              You have registered your attendance for { event.title }
            </p>
            <Button
              asChild
              >
              <Link
                href={ '/dashboard' }
              >
                Back to event dashboard
              </Link>
            </Button>
          </>
        ) : 
        (
          <form
            action={ checkInAction.bind( null, token ) }
          >
            <Button
              type={ 'submit' }
            >
              Register attendedance for { event.title }
            </Button>
          </form>
        )
      }
    </div>
  )
}

export default CheckInPage