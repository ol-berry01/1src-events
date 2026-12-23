import { prisma } from '@/lib/prisma'
import { countByStatus } from './DashboardContent'

import { createCheckInTokenAction } from '@/lib/actions/events'
import { isAdmin } from '@/lib/auth/server'

import { notFound } from 'next/navigation'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import Container from './Container'
import EventQRCode from '@/components/EventQRCode'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import Link from 'next/link'

const EventDetailContent = async ( { userId, eventId } : { userId : string, eventId : string } ) => {
  const row = await prisma.event.findFirst( {
    where: {
      id: eventId
    },
    select: {
      id: true,
      title: true,
      description: true,
      location: true,
      postRunVenue: true,
      eventDate: true,
      checkInToken: true,
      rsvps: {
        select: {
          status: true
        }
      }
    }
  } )

  if ( ! row ) {
    notFound()
  }

  const counts = countByStatus( row.rsvps )

  const event = {
    id: row.id,
    title: row.title,
    description: row.description,
    location: row.location,
    postRunVenue: row.postRunVenue,
    eventDate: row.eventDate ? row.eventDate.toISOString() : null,
    checkInToken: row.checkInToken,
    goingCount: counts.goingCount,
    maybeCount: counts.maybeCount,
    notGoingCount: counts.notGoingCount,
  }

  const rsvpRows = await prisma.eventRsvp.findMany( {
    where: {
      eventId
    },
    orderBy: {
      respondedAt: 'desc'
    },
    select: {
      id: true,
      name: true,
      status: true,
      respondedAt: true
    }
  } )

  const rsvps = rsvpRows.map( ( r ) => (
    <TableRow
      key={ r.id }
    >
      <TableCell>
        { r.name }
      </TableCell>
      <TableCell>
        <Badge
          variant={ r.status === 'going' ? 'default' : r.status === 'maybe' ? 'secondary' : 'outline' }
          className={ 'capitalize' }
        >
          { r.status === 'not_going' ? 'Not going' : r.status }
        </Badge>
      </TableCell>
      <TableCell>
        { r.respondedAt ? new Date( r.respondedAt ).toLocaleDateString() : 'N/A' }
      </TableCell>
    </TableRow>
  ) )

  const checkInUrl = event.checkInToken ? `${ process.env.NEXT_PUBLIC_APP_URL ?? '' }/check-in/${ event.checkInToken }` : null
  
  return (
    <Container
      bgColour={ 'bg-transparent' }
      yPadding={ 'pb-24' }
    >

      <div
        className={ 'flex flex-col gap-6'}
      >
        <div 
          className={ 'text-xs flex items-center justify-between' }
        >
          <div 
            className={ 'flex flex-wrap gap-2' }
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
          
          <Button
            variant={ 'outline' }
            asChild
            chevron
          >
            <Link
              href={ '/dashboard' }
            >
              Back to dashboard
            </Link>
          </Button>
        </div>


        <div
          className={ 'flex flex-wrap justify-between items-start gap-4' }
        >
          <div
            className={ 'space-y-2' }
          >
            {/* event - title */}
            <h1
              className={ 'text-2xl font-semibold tracking-tight' }
            >
              { event.title }
            </h1>

            {/* event - date */}
            <p>
              { 
                event.eventDate ? 
                new Date( event.eventDate ).toLocaleString() : 
                'No date set' 
              }

              {/* event - location */}
              { 
                event.location ?
                ' - ' + event.location :
                null
              }
            </p>

            {/* event - post run venue */}
            { 
              event.postRunVenue ? 
              <p
                className={ 'text-[var(--muted-foreground)] max-w-2xl text-sm' }
              >
                { event.postRunVenue }
              </p> : 
              '' 
            }

            {/* event - description */}
            { 
              event.description ?
              <p
                className={ 'text-[var(--muted-foreground)] max-w-2xl text-sm' }
              >{ event.description }</p> :
              null
            }
          </div>
        </div>

        { await isAdmin() && (
          <>
            {/* event - check-in link */}
            <Card>
              <CardHeader
                className={ 'text-primary text-lg font-semibold' }
              >
                Create Check-in link
              </CardHeader>
              <CardContent
                className={ 'space-y-4' }
              >
                <p
                  className={ 'text-[var(--muted-foreground)] text-sm' }
                >
                  Have members scan the generated QR code to show they&apos;ve attended the event
                </p>

                { checkInUrl ? 
                  (
                    <div
                      className={ 'bg-[var(--surface)] p-2 border border-[var(--border)] rounded-md text-sm' }
                    >
                      <EventQRCode 
                        url={ checkInUrl }
                      />
                    </div>
                  ) : 
                  <>
                    <p
                      className={ 'text-[var(--muted-foreground)] text-sm' }>
                      No invite link generated
                    </p>
                    <form 
                      action={ createCheckInTokenAction.bind( null, event.id ) }
                    >
                      <Button
                        type={ 'submit' }
                      >
                        Generate link
                      </Button>
                    </form>
                  </>
                }
              </CardContent>
            </Card>

            {/* event - attendees */}
            <Card>
              <CardHeader>
                <CardTitle>
                  Attendees
                </CardTitle>
              </CardHeader>
              <CardContent>
                { 
                  rsvps.length > 0 ? 
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Updated</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      { rsvps }
                    </TableBody>
                  </Table>
                  :
                  <p
                    className={ 'text-muted-foreground text-sm' }
                  >
                    No attendees yet
                  </p>
                }
              </CardContent>
            </Card>
          </>
        ) }
      </div>
    </Container>
  )
}

export default EventDetailContent