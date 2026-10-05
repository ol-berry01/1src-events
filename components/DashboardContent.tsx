import Link from 'next/link'

import { Button } from './ui/button'

const DashboardContent = async ( { userId } : { userId: string } ) => {
  return (
    <div>
      <div>
        <div>
          <h1>Your events</h1>
          <p>Track attendee responses and manage invite links</p>
        </div>

        <Button
          asChild
        >
          <Link
            href={ '/event/new' }
          >
            Create event
          </Link>
        </Button>
      </div>
    </div>
  )
}

export default DashboardContent