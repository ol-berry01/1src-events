import Link from 'next/link'

import { getSession } from '@/lib/auth/server'

import Questions from '@/components/Questions'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Container from '@/components/Container'

const Home = async () => {
  const session = await getSession()
  const user = session?.data?.user.id

  return (
    <>
      <Container
        bgColour={ 'bg-transparent' }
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

        { 
          ! user ? 
          <>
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
          </> : 
          <Button
            asChild
            variant={ 'ghost' }
            className={ 'mb-8' }
          >
            <Link
              href={ '/dashboard' }
            >
              Open dashboard
            </Link>
          </Button> 
        }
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
      </Container>

      <Container
        bgColour={ 'bg-alt' }
        yPadding={ 'py-24' }
      >
        <Questions />
      </Container>
    </>
  );
}

export default Home
