import { prisma } from '@/lib/prisma'
import { submitOrUpdateRsvpAction } from '@/lib/actions/events'

import { notFound } from 'next/navigation'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from './ui/button'
import { Input } from './ui/input'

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

  const submitRsvpForToken = submitOrUpdateRsvpAction.bind( 
    null,
    token
  )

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

        <CardContent>
          { 
            submitted ?
            <p className="bg-accent mb-4 p-2 border border-accent rounded-md">
              Thanks, your RSVP has been submitted.
            </p> :
            null
          }

          <form 
            action={ submitRsvpForToken }
            className={ 'flex flex-col gap-2' }
          >
            {/* form - name */}
            <div className={ 'flex flex-col gap-2' }>
              <label 
                htmlFor={ 'name' } 
                className={ 'text-sm font-medium' }
              >
                Name
                <span 
                  className={ 'text-purple-500' }
                >
                  *
                </span>
              </label>
              <Input
                id={ 'name' }
                name={ 'name' }
                placeholder={ 'Your name' }
                required
              />
            </div>

            {/* form - email */}
            <div className={ 'flex flex-col gap-2' }>
              <label 
                htmlFor={ 'email' } 
                className={ 'text-sm font-medium' }
              >
                Email
                <span 
                  className={ 'text-purple-500' }
                >
                  *
                </span>
              </label>
              <Input
                id={ 'email' }
                name={ 'email' }
                placeholder={ 'Your email' }
                required
              />
            </div>

            {/* form - email */}
            <div className={ 'flex flex-col gap-2' }>
              <label 
                htmlFor={ 'status' } 
                className={ 'text-sm font-medium' }
              >
                Attendance
                <span 
                  className={ 'text-purple-500' }
                >
                  *
                </span>
              </label>
              <select 
                id={ 'status' }
                name={ 'status' }
                defaultValue={ 'going' }
                required
                className={ 'w-full h-10 px-2 border border-border rounded-md flex' }
              >
                <option 
                  value={ 'going' }
                >
                  Going
                </option>
                <option 
                  value={ 'maybe' }
                >
                  Maybe
                </option>
                <option 
                  value={ 'not_going' }
                >
                  Not going
                </option>
              </select>
            </div>

            <Button
              type={ 'submit' }
            >
              Submit
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default InviteRsvpContent