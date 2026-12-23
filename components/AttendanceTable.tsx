import type { AttendanceRankRow } from '@/lib/actions/attendance'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'

const AttendanceTable = ( { rows } : { rows : AttendanceRankRow[] } ) => {
  const displayedRanks : number[] = []

  rows.forEach( ( row, index ) => {
    const isTie = index > 0 && row.total === rows[index - 1].total
    displayedRanks.push( index === 0 ? 1 : displayedRanks[index - 1] + ( isTie ? 0 : 1 ) )
  } )

  return (
    <div className="w-full border-2 border-background rounded-[14px] outline outline-background overflow-hidden">

      <Table>
        <TableHeader>
          <TableRow
            className={ 'bg-primary text-background font-semibold hover:bg-alt hover:text-text' }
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
                className={ 'transition duration-300 even:bg-white/10 hover:bg-text hover:text-background hover:font-semibold' }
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
    </div>
  )
}

export default AttendanceTable
