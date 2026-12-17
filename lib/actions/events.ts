'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

import { getSession, isAdmin } from '../auth/server'
import { prisma } from '../prisma'
import { RsvpStatus } from '@/app/generated/prisma/enums'

const parseCreateEvent = ( formData: FormData ) => {
  const title = String( formData.get( 'title' ) ??  '' ).trim()
  const description = String( formData.get( 'description' ) ?? '' ).trim()
  const location = String( formData.get( 'location' ) ?? '' ).trim()
  const postRunVenue = String( formData.get( 'postRunVenue' ) ?? '' ).trim()
  const eventDate = String( formData.get( 'date' ) ?? '' ).trim()
  if ( title.length < 3 || title.length > 120 ) {
    throw new Error( 'Title must be between 3 and 120 characters' )
  }

  return {
    title,
    description: description.length ? description.slice( 0, 2000 ) : null,
    location: location.length ? location.slice( 0, 200 ) : null,
    postRunVenue: postRunVenue.length ? postRunVenue.slice( 0, 200 ) : null,
    eventDate: eventDate.length ? eventDate : null
  }
}

const RSVP_STATUSES = [ 'going', 'maybe', 'not_going' ] as const

const isRsvpStatus = ( s: string ) : s is RsvpStatus => {
  return (
    RSVP_STATUSES as readonly string[]
  ).includes( s )
}

const parseRsvp = ( formData: FormData ) => {
  const name = String( formData.get( 'name' ) ?? '' ).trim()
  if ( name.length < 2 || name.length > 120 ) {
    throw new Error( 'Name must be between 2 and 120 characters' )
  }

  const email = String( formData.get( 'email' ) ?? '' ).trim()
  if ( name.length < 3 || name.length > 320 || ! email.includes( '@' ) ) {
    throw new Error( 'Email must be between 3 and 320 characters and include an @ symbol' )
  }

  const status = String( formData.get( 'status' ) ?? '' ).trim()
  if ( ! isRsvpStatus( status ) ) {
    throw new Error( 'Invalid RSVP status' )
  }

  return { name, email, status }
}



const createEventAction = async ( formData: FormData ) => {
  const session = await getSession()
  const userId = session?.data?.user?.id
  const input = parseCreateEvent( formData )

  if ( ! userId || ! await isAdmin() ) {
    throw new Error( 'You must be an admin to create events' )
  }
  
  const created = await prisma.event.create( {
    data: {
      ownerUserId: userId,
      title: input.title,
      description: input.description,
      location: input.location,
      postRunVenue: input.postRunVenue,
      eventDate: input.eventDate ? new Date( input.eventDate ) : null
    }
  } )

  redirect( `/events/${ created.id }` )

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

  const token = crypto.randomUUID().replace( /-/g, '' )

  const existing = await prisma.eventInvite.findFirst( {
    where: {
      eventId
    },
    select: {
      id: true
    }
  } )

  if ( existing ) {
    await prisma.eventInvite.update( {
      where: {
        id: existing.id
      },
      data: {
        token
      }
    } )
  } else {
    await prisma.eventInvite.create( {
      data: {
        eventId,
        token
      }
    } )
  }

}

const submitOrUpdateRsvpAction = async ( 
  token : string,
  formData: FormData
) => {
  const input = parseRsvp( formData )

  const invite  = await prisma.eventInvite.findFirst( {
    where: {
      token
    },
    select: {
      id: true,
      eventId: true,
      event: {
        select: {
          id: true
        }
      }
    }
  } )

  if ( ! invite ) {
    throw new Error( 'Invite link not found' )
  }

  const eventId = invite.event.id
  const emailNormalized = input.email.toLowerCase()

  await prisma.eventRsvp.upsert( {
    where: {
      eventId_emailNormalized: {
        eventId,
        emailNormalized
      }
    },
    create: {
      eventId,
      inviteId: invite.id,
      name: input.name,
      email: input.email,
      emailNormalized,
      status: input.status as RsvpStatus
    },
    update: {
      name: input.name,
      status: input.status as RsvpStatus,
      respondedAt: new Date()
    }
  } )

  redirect( `/invite/${ token }?submitted=1` )
}

<<<<<<< HEAD
const createCheckInTokenAction = async ( eventId : string ) => {
  const session = await getSession()
  const userId = session?.data?.user?.id

  await prisma.event.updateMany( {
    where: {
      id: eventId,
      ownerUserId: userId
    },
    data: {
      checkInToken: crypto.randomUUID().replace( /-/g, '' )
    }
  } )

  revalidatePath( `/events/${ eventId }` )
}

const checkInAction = async ( token : string ) => {
  const session = await getSession()
  const user = session?.data?.user

  if ( ! user ) {
    throw new Error( 'Only registered users can check-in' )
  }

  const event = await ( prisma.event.findFirst as unknown as ( args: {
    where: { 
      checkInToken: string 
    }
    select: { 
      id: true
    }
  } ) => Promise<{ id : string } | null> ) ( {
    where: { 
      checkInToken: token 
    },
    select: { 
      id: true 
    }
  } )
  if ( ! event ) {
    throw new Error( 'Event check-in link not found' )
  }

  await ( prisma as typeof prisma & {
    eventAttendance: {
      createMany: ( args: {
        data: Array<{
          userId: string
          eventId: string
          name: string
          emailNormalized: string
          method: 'qr'
        }>
        skipDuplicates: boolean
      } ) => Promise<unknown>
    }
  } ).eventAttendance.createMany( {
    data: [ {
      userId: user.id,
      eventId: event.id,
      name: user.name || user.email,
      emailNormalized: user.email.toLowerCase(),
      method: 'qr'
    } ],
    skipDuplicates: true
  } )

  revalidatePath( `/events/${ event.id }` )
}

export { createEventAction, createInviteLinkAction, submitOrUpdateRsvpAction, createCheckInTokenAction, checkInAction }
=======
const createCheckInTokenAction = async ( eventId : string ) => {}

export { createEventAction, createInviteLinkAction, submitOrUpdateRsvpAction,  }
>>>>>>> 20034a4 (feat: register createCheckInTokenAction events server action)
