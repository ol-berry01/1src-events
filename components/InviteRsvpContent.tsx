import { prisma } from '@/lib/prisma'

import { notFound } from 'next/navigation'

import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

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
    <div className={ 'w-full max-w-2xl mx-auto' }>
      <Card>
        <CardHeader className={ 'spacy-y-4' }>
          <Badge
            className={ 'w-fit' }
            variant={ 'secondary' }
          >
            RSVP
          </Badge>
          
          <CardTitle>
            { event.title }
          </CardTitle>

          <p className='text-muted-foreground text-sm'>
            { event.eventDate ? 
              new Date( event.eventDate ).toLocaleString() :
              'No date selected'
            }

            {
              event.location ?
              ` - ${ event.location }` :
              ''
            }
          </p>

          { 
            event.description ?
            <p className={ 'text-muted-foreground' }>
              { event.description }
            </p> :
            null
          }
        </CardHeader>
      </Card>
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
    </div>
  )
}

export default InviteRsvpContent