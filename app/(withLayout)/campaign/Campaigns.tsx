"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsTrigger } from '@/components/ui/tabs';
import { Campaign } from '@/types/Campaign';
import { updateLeadData } from '@/utils/CampaigUtil';
import { TabsList } from '@radix-ui/react-tabs';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
const Campaigns = ({campaigns} : { campaigns : Campaign[] }) => {

const [filter,setFilter] = useState('all') ; 

const router = useRouter() ; 

updateLeadData(campaigns) ; 

return (
    <div className='p-4'> 
    <div>    
    <Tabs defaultValue='all' className='bg-[#C7C7C9] p-1 text-sm w-[390px] rounded-sm' > 
        <TabsList >
            <TabsTrigger value='all'       onClick={()=>{ setFilter('all') }}> All Campaigns </TabsTrigger>
            <TabsTrigger value='active'    onClick={()=>{ setFilter('Active') }}> Active </TabsTrigger>
            <TabsTrigger value='paused'    onClick={()=>{ setFilter('Paused') }}> Paused </TabsTrigger>
            <TabsTrigger value='completed' onClick={()=>{ setFilter('Completed') }}> Completed </TabsTrigger>
            <TabsTrigger value='draft'     onClick={()=>{ setFilter('Draft') }}> Draft </TabsTrigger>
        </TabsList>
    </Tabs>
    </div> 
    <div className="p-2 shadow-md rounded-sm border-1 my-2">
    <div className="h-[83vh] overflow-y-auto scrollbar-hide">
    <Table className="">
        <TableHeader className="">
          <TableRow  className="font-extrabold">
            <TableHead className='text-center'>Name</TableHead>
            <TableHead className='text-center'>Status</TableHead>
            <TableHead className='text-center'>Total Leads</TableHead>
            <TableHead className='text-center'>Request Status</TableHead>
            <TableHead className='text-center'>Connection Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          { campaigns.filter( (campaign) => filter === 'all' || filter === campaign.status)
                     .map((campaign,idx) => 
                     <TableRow key={idx} className='text-center cursor-pointer hover:bg-[#E4E3E6]'   onClick={ () => router.push(`/camapign/${campaign.id}`)  }> 
                      <TableCell className='font-bold'>{campaign.name}</TableCell>
                      <TableCell>{campaign.status}</TableCell>
                      <TableCell>{campaign.total}</TableCell>
                      <TableCell>
                        <div className='flex justify-around text-xs'>  
                            <div className='flex gap-1 items-center'> 
                                <Image src='contact.svg' width={13} height={13} alt='converted' /> 
                                { campaign.converted}  
                            </div>
                            <div className='flex gap-1 items-center'> 
                                <Image src='pending.svg' width={15} height={15} alt='pending' /> 
                                { campaign.pending}  
                            </div>
                            <div className='flex gap-1 items-center'> 
                                <Image src='cross.svg' width={15} height={15} alt='' /> 
                                { campaign.declined}  
                            </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className='flex justify-evenly text-xs '>  
                            <div className='flex gap-1 items-center '> 
                                <Image src='tick.svg' width={15} height={15} alt='converted' /> 
                                { campaign.connected}  
                            </div>
                            <div className='flex gap-1 items-center'> 
                                <Image src='responded.svg' width={15} height={15} alt='pending' /> 
                                { campaign.total!  - campaign.connected! }   
                            </div>
                        </div>
                      </TableCell>
                      </TableRow>
                     )
            }
        </TableBody>
      </Table>
    </div>
    </div>
    </div>
   )
}

export default Campaigns ;