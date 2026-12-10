import Link from 'next/link'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const Home = () => {
  return (
    <div 
      className={ 'flex flex-1 flex-col gap-8' }
    >
      <section className={ 'space-y-4' }>
        <Badge 
          className={ 'w-fit' }
        >
          1SRC Events Planner
        </Badge>
        <h1 
          className={ 'text-4xl font-semibold tracking-light' }
        >
          Welcome to One Stride Run Club
        </h1>
        <p 
          className={ 'text-muted-foreground max-w-2xl' }
        >
          See upcoming events, RSVP to them and track your attendance over the year.
        </p>
        <div 
          className={ 'flex flex-wrap gap-3' }
        >
          <Button
            asChild
          >
            <Link
              href={ '/auth/sign-up' }
            >
              Create account
            </Link>
          </Button>
          <Button
            asChild
            variant={ 'outline' }
          >
            <Link
              href={ '/auth/sign-in' }
            >
              Sign in
            </Link>
          </Button>
          <Button
            asChild
            variant={ 'ghost' }
          >
            <Link
              href={ '/dashboard' }
            >
              Open dashboard
            </Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>
              RSVP to events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p
              className={ 'text-muted-foreground' }
            >
              Quickly and easily respond to club event invitations
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>
              Share invite links
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p
              className={ 'text-muted-foreground' }
            >
              Share event details with friends
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>
              Track attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p
              className={ 'text-muted-foreground' }
            >
              See yourattendance at events through out the year
            </p>
            <p
              className={ 'text-muted-foreground' }
            >
              Responses are confirmed at each event
            </p>
          </CardContent>
        </Card>
      </section>

      {/* <section className={ 'space-y-4' }>
        <Badge 
          className={ 'w-fit' }
        >
          Next.js 16 + Neon Auth + Neon Postgres
        </Badge>
        <h1 
          className={ 'text-4xl font-semibold tracking-light' }
        >
          Plan events and track RSVPs rapidly
        </h1>
        <p 
          className={ 'text-muted-foreground max-w-2xl' }
        >
          Create events, share unique invite links and watch attendees RSVP status update in real-time.
        </p>
        <div 
          className={ 'flex flex-wrap gap-3' }
        >
          <Button
            asChild
          >
            <Link
              href={ '/auth/sign-up' }
            >
              Create account
            </Link>
          </Button>
          <Button
            asChild
            variant={ 'outline' }
          >
            <Link
              href={ '/auth/sign-in' }
            >
              Sign in
            </Link>
          </Button>
          <Button
            asChild
            variant={ 'ghost' }
          >
            <Link
              href={ '/dashboard' }
            >
              Open dashboard
            </Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>
              Create events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p
              className={ 'text-muted-foreground' }
            >
              Set title, date and details in seconds
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>
              Share invite links
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p
              className={ 'text-muted-foreground' }
            >
              Generate unique event tokens for each event
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>
              Track attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p
              className={ 'text-muted-foreground' }
            >
              See attendee lists and response totals at a glance.
            </p>
            <p
              className={ 'text-muted-foreground' }
            >
              Response statuses are always up to date
            </p>
          </CardContent>
        </Card>
      </section> */}
    </div>
  );
}

export default Home
