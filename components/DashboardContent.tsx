import { prisma } from '@/lib/prisma'
import type { RsvpStatus as PrismaRsvpStatus } from '@/app/generated/prisma/client'

import { isAdmin } from '@/lib/auth/server'

import Link from 'next/link'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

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
  const rows = await prisma.event.findMany( {
    where: {
      ownerUserId: userId
    },
    orderBy: {
      createdAt: 'desc'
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
    <div
      className={ 'flex flex-1 flex-col gap-6' }
    >
      <div
        className={ 'flex flex-wrap justify-between items-center gap-3' }
      >
        <div>
          <h1
            className={ 'text-2xl font-semibold tracking-tight' }
          >Your events</h1>
          <p
            className={ 'text-[var(--muted-foreground)] text-sm'}
          >Track attendee responses and manage invite links</p>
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
          { events.map( ( event ) => (
            <Card
              key={ event.id }
              className={ 'flex flex-col gap-2' }
            >
              <CardHeader
                className={ 'space-y-2' }
              >
                <div
                  className={ 'flex justify-between items-start gap-4' }
                >
                  <CardTitle
                    className={ 'text-lg font-medium'}
                  >
                    { event.title }
                  </CardTitle>
                  
                  <Button
                    size={ 'sm' }
                    asChild
                  >
                    <Link
                      href={ `/events/${ event.id }` }
                    >
                      Open event
                    </Link>
                  </Button>
                </div>

                <div
                  className={ 'text-xs flex flex-wrap gap-2' }
                >
                  <Badge>
                    Going { event.goingCount }
                  </Badge>
                  <Badge 
                    variant={ 'secondary' }
                  >
                    Maybe { event.maybeCount }
                  </Badge>
                  {/* <Badge 
                    variant={ 'secondary' }
                  >
                    Not going { event.notGoingCount }
                  </Badge> */}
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
              </CardHeader>
            </Card>
          ) )}
        </div>
       }

    </div>
  )
}

export default DashboardContent