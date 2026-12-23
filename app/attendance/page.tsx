import { redirect } from 'next/navigation'

import { getYearlyAttendanceRanking } from '@/lib/actions/attendance'
import AttendanceTable from '@/components/AttendanceTable'
import { isAdmin } from '@/lib/auth/server'

import Container from '@/components/Container'


const AttendancePage = async () => {
  const year = new Date().getFullYear()
  const runners = await getYearlyAttendanceRanking( year )

  if ( ! await isAdmin() ) {
    redirect( '/dashboard' )
  }

  return (
    <Container
      bgColour={ 'bg-transparent' }
      yPadding={ 'pb-12 md:pb-24' }
    >
      <div
        className={ 'w-full max-w-4xl mx-auto text-start flex flex-col items-center gap-4' }
      >
        <h1
          className={ 'w-full text-2xl font-semibold' }
        >
          <span className={ 'text-primary' }>{ year }</span> leaderboard
        </h1>

        <AttendanceTable 
          rows={ runners }
        />
      </div>
    </Container>
  )
}

export default AttendancePage
