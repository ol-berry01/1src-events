import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'

const AttendanceTable = () => {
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
