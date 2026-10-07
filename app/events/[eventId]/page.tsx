import { getSession } from '@/lib/auth/server'

const EventDetailsPage = async ( { params } : { params : Promise<{ eventId : string }> } ) => {
  const { eventId } = await params

  const session = await getSession()

  return (
    <div>EventDetailsPage</div>
  )
}

export default EventDetailsPage