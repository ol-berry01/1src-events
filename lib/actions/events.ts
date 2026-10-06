'use server'

import { getSession } from '../auth/server'

const parseCreateEvent = ( formData: FormData ) => {
  const title = String( formData.get( 'title' ) ??  '' ).trim()
  const description = String( formData.get( 'description' ) ?? '' ).trim()
  const location = String( formData.get( 'location' ) ?? '' ).trim()
  const eventDate = String( formData.get( 'date' ) ?? '' ).trim()
  if ( title.length < 3 || title.length > 120 ) {
    throw new Error( 'Title must be between 3 and 120 characters' )
  }

  return {
    title,
    description: description.length ? description.slice( 0, 2000 ) : null,
    location: location.length ? location.slice( 0, 200 ) : null,
    eventData: eventDate.length ? eventDate : null
  }
}

const createEventAction = async ( formData: FormData ) => {
  const session = await getSession()
  const userId = session?.data?.user?.id
  const input = parseCreateEvent( formData )
}

export default createEventAction