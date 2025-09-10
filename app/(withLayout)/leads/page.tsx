"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useQuery } from "@tanstack/react-query";
import { Lead } from "@/types/Lead";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const fetchLeads  = async() => { 
  const leads : Lead[] = await fetch('/api/leads').then( res => res.json() ) ;  
  return leads ;
} 


const page = () => { 
  const query  = useQuery( { queryKey : ['leads']  , queryFn : fetchLeads}) ; 
  const status = query.status ; 
  const leads : Lead[] = query.data! ;    
  const x = Array(50).fill(0) ; 
  const [currentLead,setCurrentLead] = useState<null|Lead>(null) ;

  return (
    <div className="m-10 p-2 shadow-md rounded-sm border-1">
    <div className="h-[83vh] overflow-y-auto scrollbar-hide">
    <Sheet>
    <Table className="">
        <TableHeader className="">
          <TableRow className="font-extrabold">
            <TableHead className="text-center">Name</TableHead>
            <TableHead className="text-center">Campaign Name</TableHead>
            <TableHead className="text-center">Status</TableHead>
          </TableRow>
        </TableHeader>
        { status === 'pending' ? 
            <TableBody> 
            {x.map(  ( _ , idx )  => (
            <TableRow key={idx}> 
              <TableCell className='shimmer p-2'></TableCell>
              <TableCell className='shimmer p-2'></TableCell>
              <TableCell className='shimmer p-2'></TableCell>
            </TableRow> ))
            }
            </TableBody>    
          : status === 'success' ?
          <TableBody>
          { leads.map( (lead,idx) => ( 
            <SheetTrigger asChild >
              <TableRow key={idx} className="cursor-pointer" onClick={()=> { setCurrentLead(lead) }}>
                <TableCell className="text-center">
                  <div className="font-bold"> {lead.full_name} </div>
                  <div> {lead.company} </div>
                </TableCell>
                <TableCell className="text-center">{lead.campaign?.name}</TableCell>
                <TableCell className="text-center"> {lead.status} </TableCell>
              </TableRow>
            </SheetTrigger>
            ))
          }
          </TableBody> : 
          <div> 
            Error fetching data
          </div>
        }
      </Table>
      <SheetContent> 
        <div className="p-2"> 
          <div className="text-lg"> {currentLead?.full_name}</div>
          <div> {currentLead?.company}  </div> 
          <div> {currentLead?.status} </div>
          <div> { currentLead?.email } </div> 
          <div> { currentLead?.linkedin_url } </div>
        </div>
      </SheetContent>
      </Sheet>
    </div>
    </div>
  )
}
export default page