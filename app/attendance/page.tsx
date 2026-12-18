import { getYearlyAttendanceRanking } from '@/lib/actions/attendance'
import AttendanceTable from '@/components/AttendanceTable'

const AttendancePage = () => {
  const year = new Date().getFullYear()
  const runners = getYearlyAttendanceRanking( year )

  return (
    <div
      className={ 'mx-auto max-w-4xl p-6' }
    >
      <h1
        className={ 'text-2xl font-semibold' }
      >
        <span className={ 'text-primary' }>{ year }</span> leaderboard
      </h1>
    </div>
  )
}

export default AttendancePage
