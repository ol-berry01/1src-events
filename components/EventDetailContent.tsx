import { prisma } from '@/lib/prisma'
import { countByStatus } from './DashboardContent'

import { notFound } from 'next/navigation'
import { Button } from './ui/button'
import Link from 'next/link'

const EventDetailContent = async ( { userId, eventId } : { userId : string, eventId : string } ) => {
  const row = await prisma.event.findFirst( {
    where: {
      id: eventId,
      ownerUserId: userId
    },
    select: {
      id: true,
      title: true,
      description: true,
      location: true,
      eventDate: true,
      invite: {
        select: {
          token: true
        }
      },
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
    eventDate: row.eventDate ? row.eventDate.toISOString() : null,
    inviteToken: row.invite?.token ?? null,
    goingCount: counts.goingCount,
    maybeCount: counts.maybeCount,
    notGoingCount: counts.notGoingCount,
  }
  
  return (
    <div>
      <div>
        <div>
          {/* event - title */}
          <h1>
            { event.title }
          </h1>

          {/* event - date */}
          <p>
            { 
              event.eventDate ? 
              new Date( event.eventDate ).toLocaleString() : 
              'No date set' 
            }
          </p>

          {/* event - location */}
          { 
            event.location ?
            <p>{ ` - ${ event.location }` }</p> :
            null
          }

          {/* event - description */}
          { 
            event.description ?
            <p>{ event.description }</p> :
            null
          }
        </div>

        <Button
          asChild
        >
          <Link
          href={ '/dashboard' }
          >
            Back to dashboard
          </Link>
        </Button>
      </div>
    </div>
  )
}

export default EventDetailContent