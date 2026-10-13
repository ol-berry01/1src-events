'use server'

import { redirect } from 'next/navigation'
import { getSession } from '../auth/server'
import { prisma } from '../prisma'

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
    eventDate: eventDate.length ? eventDate : null
  }
}

const createEventAction = async ( formData: FormData ) => {
  const session = await getSession()
  const userId = session?.data?.user?.id
  const input = parseCreateEvent( formData )

  try {
    const created = await prisma.event.create( {
      data: {
        ownerUserId: userId,
        title: input.title,
        description: input.description,
        location: input.location,
        eventDate: input.eventDate ? new Date( input.eventDate ) : null
      }
    } )

    redirect( `/events/${ created.id }` )
  } catch ( error ) {
    console.error( error )
  }

}

const createInviteLinkAction = async ( eventId: string ) => {
  const session = await getSession()
  const userId = session?.data?.user?.id

  const owns = await prisma.event.findFirst( {
    where: {
      id: eventId,
      ownerUserId: userId
    },
    select: {
      id: true
    }
  } )

  if ( ! owns ) {
    throw new Error( 'No events found' )
  }

  try {
    const created = await prisma.event.create( {
      data: {
        ownerUserId: userId,
        title: input.title,
        description: input.description,
        location: input.location,
        eventDate: input.eventDate ? new Date( input.eventDate ) : null
      }
    } )

    redirect( `/events/${ created.id }` )
  } catch ( error ) {
    console.error( error )
  }

}

export { createEventAction, createInviteLinkAction }