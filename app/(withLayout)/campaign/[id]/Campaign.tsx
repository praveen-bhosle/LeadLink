"use client"

import { Tabs, TabsContent, TabsTrigger } from '@/components/ui/tabs';
import { Campaign } from '@/types/Campaign';
import { TabsList } from '@radix-ui/react-tabs';
import React, { useState } from 'react'

const Campaigns = ({campaign} : { campaign : Campaign }) => {
const [current,setCurrent] = useState('overview') ; 
return (
    <div className='p-4 space-y-2'> 
    <div> Camapign Details </div>
    <div>    
    <Tabs defaultValue='overview' className='bg-[#C7C7C9] p-1 text-sm w-[300px] rounded-sm' > 
        <TabsList >
            <TabsTrigger value='overview'   onClick={()=>{ setCurrent('overview') }}> Overview </TabsTrigger>
            <TabsTrigger value='leads'      onClick={()=>{ setCurrent('leads') }}   > Leads </TabsTrigger>
            <TabsTrigger value='messages'   onClick={()=>{ setCurrent('messges') }} > Messages </TabsTrigger>
            <TabsTrigger value='settings'   onClick={()=>{ setCurrent('settings') }}> Settings</TabsTrigger>
        </TabsList>
    </Tabs>
    </div> 
    <div> 
        { current === 'overview' ? 
        <div> 
        <div className='flex justify-between'> 
          <div> Total Leads  </div> 
          <div> Request Sent </div> 
          <div> Request Accepted </div>  
          <div> Request Replied </div> 
        </div> 
        <div> 
            <div>
                <div> Campaing Progress </div> 
                <div> Leads Contacted   </div>
                <div> Acceptance Rate   </div> 
                <div> Reply Rate </div>  
            </div>
            <div> 
                <div> Campaign Details </div> 
                <div> Start Date   </div> 
                <div> Status : {campaign.status } </div> 
                <div> Conversion Rate : { campaign.total ? campaign.converted! / campaign.total : 0.0} % </div> 
            </div> 
        </div> 
        </div> 
        : current === 'leads' ? 
        <div> 
        </div> 
        : current === 'messages' ?
        <div>
        </div> : 
        <div> 
        <div> Toggle camap </div> 
        <div> Delete campaign  </div> 
        </div> 
        }
    </div>
    </div>
   )
}

export default Campaigns ;