"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useEffect, useState } from "react"
import { leadType } from "./type";

const page = () => { 

  const [cursor,setCursor] = useState(0) ; 
  const [leads, setLeads] = useState<leadType[]>([]) ; 

  const fetchLeads  = async() => { 
    const leads : leadType[] = await fetch(`/api/leads?cursor=${cursor}`).then( res => res.json() ) ;  
    setLeads(leads) ; 
  } 

  useEffect( () => { 
    fetchLeads() ; 
  },[])
  return (
    <div className="m-10 p-2 shadow-md rounded-sm border-1">
    <div className="h-[83vh] overflow-y-auto scrollbar-hide">
    <Table className="">
        <TableHeader className="">
          <TableRow className="font-extrabold">
            <TableHead>Name</TableHead>
            <TableHead>Campaign Name</TableHead>
            <TableHead>Activity</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          { 
            leads.map( (lead,id) => ( 
            <TableRow>
              <TableCell>
                <div> {lead.lead_name} </div>
                <div> {lead.lead_company} </div>
              </TableCell>
              <TableCell>{lead.campaign_name}</TableCell>
              <TableCell>activity</TableCell>
              <TableCell>{lead.lead_status}</TableCell>
            </TableRow>
            )
            )
          }
        </TableBody>
      </Table>
    </div>
    </div>
  )
}
export default page