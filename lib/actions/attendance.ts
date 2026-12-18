import { prisma } from '@/lib/prisma'

type AttendanceRankRow = {
  emailNormalized: string
  name: string
  total: number
}

 const getYearlyAttendanceRanking = async ( year = new Date().getFullYear() ) : Promise<AttendanceRankRow[]> => {
  return prisma.$queryRaw<AttendanceRankRow[]>``
}

export { type AttendanceRankRow, getYearlyAttendanceRanking }
