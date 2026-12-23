import { prisma } from '@/lib/prisma'
import type { RsvpStatus as PrismaRsvpStatus } from '@/app/generated/prisma/client'

import { isAdmin } from '@/lib/auth/server'

import Link from 'next/link'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import Container from '@/components/Container'


export const countByStatus = ( rsvps : { status: PrismaRsvpStatus }[] ) => {
  let goingCount = 0
  let maybeCount = 0
  let notGoingCount = 0

  for ( const rsvp of rsvps ) {
    if ( rsvp.status === 'going' ) goingCount++
    else if ( rsvp.status === 'maybe' ) maybeCount++
    else if ( rsvp.status === 'not_going' ) notGoingCount++
  }

  return { goingCount, maybeCount, notGoingCount }
}

const DashboardContent = async ( { userId } : { userId: string } ) => {
  const startOfToday = new Date()
  startOfToday.setHours(0, 0, 0, 0)

    const rows = await prisma.event.findMany( {
      where: {
        eventDate: { gte: startOfToday }
      },
      orderBy: {
        eventDate: 'asc'
      },
      select: {
        id: true,
        title: true,
        eventDate: true,
        location: true,
        rsvps: {
          select: {
            status: true
          }
        }
      }
    } )

  const events = rows.map( ( event ) => ( 
    {
      id: event.id,
      title: event.title,
      eventDate: event.eventDate ? event.eventDate.toISOString() : null,
      location: event.location,
      ...countByStatus( event.rsvps )
    }

  ) )

  return (
    <Container
      bgColour={ 'bg-transparent' }
      yPadding={ 'pb-12 md:pb-24' }
    >

      <div
        className={ 'flex flex-1 flex-col gap-6' }
      >
        <div
          className={ 'flex flex-wrap justify-between items-center gap-3' }
        >
          <div>
            <Badge
              className={ 'mb-4' }
            >
              Club events
            </Badge>

            <h1
              className={ 'text-2xl font-semibold tracking-tight' }
            >Upcoming events</h1>
            <p
              className={ 'text-[var(--muted-foreground)] text-sm'}
            >View our upcoming events and RSVP to them</p>
          </div>

          { await isAdmin() && (
            <Button
              asChild
            >
              <Link
                href={ '/events/new' }
              >
                Create event
              </Link>
            </Button>
          ) }
        </div>

        {/* events list */}
        { events.length === 0 ?
          <Card>
            <CardHeader>
              <CardTitle>No events yet</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-[var(--muted-foreground)]] text-sm">Create your first event to start collecting RSVPs</p>
            </CardContent>
          </Card>
          : <div
              className={ 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3' }
            >
            { events.map( ( event, index ) => (
              <Card
                key={ event.id }
                className={ 'h-full aspect-[4/3] transition-all duration-300 relative flex flex-col gap-2 first-of-type:border first-of-type:!border-primary hover:scale-104 hover:shadow-lg/25 hover:shadow-primary' }
              >
                <CardHeader
                  className={ 'h-full space-y-2' }
                >
                  <div
                    className={ 'h-full flex justify-between items-start gap-4' }
                  >
                    <CardTitle
                      className={ 'text-lg font-medium'}
                    >
                      { event.title }
                    </CardTitle>

                    { index === 0 &&(
                      <Badge
                        variant={ 'outline' }
                        className={ 'bg-primary text-background !border-primary' }
                      >
                        Next event
                      </Badge>
                    ) }
                  </div>

                  <div
                    className={ 'text-xs flex flex-wrap gap-2' }
                  >
                    <Badge>
                      Going { event.goingCount }
                    </Badge>
                    <Badge 
                      variant={ 'outline' }
                    >
                      Maybe { event.maybeCount }
                    </Badge>
                  </div>

                  <p>
                    { 
                      event.eventDate ? 
                      new Date( event.eventDate ).toLocaleString() : 
                      'No date set'
                    }

                    {
                      event.location ? 
                      ` - ${ event.location }` :
                      ''
                    }
                  </p>

                  <Button
                    asChild
                    chevron
                    size={ 'sm' }
                    className={ 'mt-auto w-fit absolute bottom-4 left-4 before:content-[""] before:absolute before:inset-0' }
                  >
                    <Link
                      href={ `/events/${ event.id }` }
                    >
                      View event
                    </Link>
                  </Button>
                </CardHeader>
              </Card>
            ) )}
          </div>
        }

      </div>
    </Container>
  )
}

export default DashboardContent