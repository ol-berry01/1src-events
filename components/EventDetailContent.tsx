import { prisma } from '@/lib/prisma'
import { countByStatus } from './DashboardContent'

import { notFound } from 'next/navigation'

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
  
  return (
    <div>EventDetailContent</div>
  )
}

export default EventDetailContent