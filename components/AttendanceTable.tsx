import type { AttendanceRankRow } from '@/lib/actions/attendance'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'

const AttendanceTable = ( { rows } : { rows : AttendanceRankRow[] } ) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>
            Rank
          </TableHead>
          <TableHead>
            Name
          </TableHead>
          <TableHead>
            Runs Attended
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell></TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

export default AttendanceTable
