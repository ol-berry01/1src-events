import { getYearlyAttendanceRanking } from '@/lib/actions/attendance'
import AttendanceTable from '@/components/AttendanceTable'

const AttendancePage = async () => {
  const year = new Date().getFullYear()
  const runners = await getYearlyAttendanceRanking( year )

  return (
    <div
      className={ 'max-w-4xl' }
    >
      <h1
        className={ 'text-2xl font-semibold' }
      >
        <span className={ 'text-primary' }>{ year }</span> leaderboard
      </h1>

      <AttendanceTable 
        rows={ runners }
      />
    </div>
  )
}

export default AttendancePage
