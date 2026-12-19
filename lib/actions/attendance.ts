import { prisma } from '@/lib/prisma'

type AttendanceRankRow = {
  emailNormalized: string
  name: string
  total: number
}

 const getYearlyAttendanceRanking = async ( year = new Date().getFullYear() ) : Promise<AttendanceRankRow[]> => {
  return prisma.$queryRaw<AttendanceRankRow[]>`
    SELECT
      ea.email_normalized AS "emailNormalized",
      (array_agg(ea.name ORDER BY ea.attended_at DESC))[1] AS "name",
      COUNT(DISTINCT ea.event_id)::int AS "total"
    FROM event_attendances ea
    JOIN events e ON e.id = ea.event_id
    WHERE e.event_date IS NOT NULL
      AND EXTRACT(YEAR FROM e.event_date AT TIME ZONE 'Europe/London') = ${year}
    GROUP BY ea.email_normalized
    ORDER BY "total" DESC, "name" ASC
  `
}

export { type AttendanceRankRow, getYearlyAttendanceRanking }
