import { prisma } from '@/lib/prisma'

import { notFound } from 'next/navigation'

const InviteRsvpContent = async ( 
  { 
    token,
    submitted 
  } : {
    token: string
    submitted: boolean
  } ) => {
  const row = await prisma.eventInvite.findFirst( {
    where: {
      token
    },
    include: {
      event: {
        select: {
          id: true,
          title: true,
          description: true,
          location: true,
          eventDate: true
        }
      }
    }
  } )

  if ( ! row ) {
    notFound()
  }

  const e = row.event
  const event = {
    title: e.title,
    description: e.description,
    location: e.location,
    eventDate: e.eventDate ? e.eventDate.toISOString() : null
  }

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
          >
          </h1>
          <p
            className={ 'text-muted-foreground text-sm'}
          >
          </p>
        </div>
      </div>
    </div>
  )
}

export default InviteRsvpContent