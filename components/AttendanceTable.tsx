import type { AttendanceRankRow } from '@/lib/actions/attendance'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'

const AttendanceTable = ( { rows } : { rows : AttendanceRankRow[] } ) => {
  let currentRank = 1
  const ranks = rows.map( ( rank, index ) => {
    index > 0 && rank.total === rows[index - 1].total ?
    undefined :
    index + 1
  } )

  const displayedRanks = ranks.map( ( rank ) => ( currentRank = rank ?? currentRank ) )
  return (
    <Table>
      <TableHeader>
        <TableRow
          className={ 'bg-primary text-background font-semibold hover:bg-primary hover:text-background' }
        >
          <TableHead
            className={ 'text-background md:w-[25%] font-semibold' }
          >
            Rank
          </TableHead>
          <TableHead
            className={ 'text-background md:w-[50%] font-semibold' }
          >
            Name
          </TableHead>
          <TableHead
            className={ 'text-background md:w-[25%] font-semibold' }
          >
            Runs Attended
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {
          rows.length >= 1 ? rows.map( ( row, index ) => (
            <TableRow
              key={ index }
              className={ 'even:bg-white/10 hover:bg-text hover:text-background hover:font-semibold' }
            >
              <TableCell
              >
                { displayedRanks[index] }
              </TableCell>
              <TableCell
              >
                { row.name }
              </TableCell>
              <TableCell
              >
                { row.total }
              </TableCell>
            </TableRow>
          ) ) :
          <TableRow>
            <TableCell
              colSpan={ 3 }
            >
              No attendances yet
            </TableCell>
          </TableRow>
        }
      </TableBody>
    </Table>
  )
}

export default AttendanceTable
