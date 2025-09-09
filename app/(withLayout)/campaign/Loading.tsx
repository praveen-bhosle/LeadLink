

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

import React from 'react'

type Props = {}

const Loading = (props: Props) => {
  const x = new Array(50).fill(0) ; 
  return (
    <div className="m-10 p-2 shadow-md rounded-sm border-1">
    <div className="h-[83vh] overflow-y-auto scrollbar-hide">
    <Table className="">
        <TableHeader className="">
          <TableRow  className="font-extrabold">
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Total Leads</TableHead>
            <TableHead>Request Status</TableHead>
            <TableHead>Connection Status</TableHead>
          </TableRow>
        </TableHeader>
        { x.map(  ( _ , idx )  => (
            <TableBody key={ idx}>
            <TableRow> 
              <TableCell className='shimmer p-2'></TableCell>
              <TableCell className='shimmer p-2'></TableCell>
              <TableCell className='shimmer p-2'></TableCell>
              <TableCell className='shimmer p-2'></TableCell>
              <TableCell className='shimmer p-2'></TableCell>
            </TableRow>
            </TableBody>
        ))}
      </Table>
    </div>
    </div>
  )
}

export default Loading