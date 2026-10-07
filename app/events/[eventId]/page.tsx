import { getSession } from '@/lib/auth/server'

import EventDetailContent from '@/components/EventDetailContent'

const EventDetailsPage = async ( { params } : { params : Promise<{ eventId : string }> } ) => {
  const { eventId } = await params

  const session = await getSession()

  return (
    <EventDetailContent
      userId={ session?.data?.user.id }
      eventId={ eventId }
    />
  )
}

export default EventDetailsPage