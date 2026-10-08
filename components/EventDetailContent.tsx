import { prisma } from '@/lib/prisma'

const EventDetailContent = async ( { userId, eventId } : { userId : string, eventId : string } ) => {
  const row = await prisma.event.findFirst( {
    where: {
      id: eventId,
      ownerUserId: userId
    }
  } )
  
  return (
    <div>EventDetailContent</div>
  )
}

export default EventDetailContent