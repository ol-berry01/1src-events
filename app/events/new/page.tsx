'use client'

import { createEventAction } from '@/lib/actions/events'

import { useForm } from 'react-hook-form'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const NewEventPage = () => {
  const form = useForm()

  return (
    <div
      className={ 'm-full mx-auth max-w-2xl'}
    >
      <Card>
        <CardHeader>
          <CardTitle>Create Event</CardTitle>
        </CardHeader>
        <CardContent
          className={ 'flex flex-col gap-4'}
        >
          <Form 
            { ...form }
            >
            <form
              action={ createEventAction }
              className={ 'flex flex-col gap-4' }
            >
              {/* form - title */}
              <FormField
                control={ form.control }
                name={ 'title' }
                render={ ({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={ 'Enter event title' }
                        required
                        { ...field }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                ) }
              />

              {/* form - description */}
              <FormField
                control={ form.control }
                name={ 'description' }
                render={ ({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={ 'Optional details about the event' }
                        { ...field }
                      />
                    </FormControl>
                  </FormItem>
                ) }
              />

              {/* form - location */}
              <FormField
                control={ form.control }
                name={ 'location' }
                render={ ({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={ 'Optional event location' }
                        { ...field }
                      />
                    </FormControl>
                  </FormItem>
                ) }
              />

              {/* form - post run venue */}
              <FormField
                control={ form.control }
                name={ 'postRunVenue' }
                render={ ({ field }) => (
                  <FormItem>
                    <FormLabel>Post Run Venue</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={ 'Where are people meeting after?' }
                        required
                        { ...field }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                ) }
              />

              {/* form - date */}
              <FormField
                control={ form.control }
                name={ 'date' }
                render={ ({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={ 'Optional event date' }
                        type={ 'datetime-local' }
                        { ...field }
                      />
                    </FormControl>
                    <FormMessage 
                    >
                      Optional, date can be set later
                    </FormMessage>
                  </FormItem>
                ) }
              />

              <div
                className={ 'flex justify-start gap-2' }
              >
                <Button
                  type={ 'submit' }
                >
                  Create Event
                </Button>

                <Button
                  type={ 'button' }
                  variant={ 'outline' }
                  asChild
                >
                  <Link
                    href={ '/dashboard' }
                  >
                    Cancel
                  </Link>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}

export default NewEventPage