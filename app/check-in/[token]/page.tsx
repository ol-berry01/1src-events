import { notFound } from 'next/navigation'
import Link from 'next/link'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth/server'
import { checkInAction } from '@/lib/actions/events'

import { Button } from '@/components/ui/button'
import Container from '@/components/Container'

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
      title: true,
      eventDate: true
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
    <Container
     bgColour={ 'bg-transparent' }
     yPadding={ 'min-h-[calc(100vh-96px)] pb-12 md:pb-24' }
    >
      <div
        className={ 'flex flex-col gap-4' }
      >
        <h1 
          className={ 'text-2xl font-semibold flex flex-col md:flex-row md:justify-between md:items-end' }
        >
          { event.title }
          <span 
            className={ 'text-primary text-base font-normal' }
          >
            { event.eventDate ? new Date( event.eventDate ).toLocaleDateString() : '' }
          </span>
        </h1>

        { 
          attended ?
          (
            <>
              <p>
                Congratulations on another great effort!
              </p>
              <p>
                You recorded your attendance at our <span className={ 'text-primary font-semibold' }>{ event.title }</span> run.
              </p>
              <p>
                You&apos;ve now been to <span className={ 'text-primary font-semibold' }>XX</span> run{ false ? `'s` : '' } this year.
              </p>
              <Button
                asChild
                >
                <Link
                  href={ '/dashboard' }
                >
                  Events dashboard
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
                Register attendance
              </Button>
            </form>
          )
        }
      </div>
    </Container>
  )
}

export default CheckInPage