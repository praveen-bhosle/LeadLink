"use client" 

import { useCampaignsQuery } from "@/hooks/useCampaignsQuery";
import { Campaign } from "@/types/Campaign";
import { useEffect, useState } from "react";
import Loading from "./Loading";
import Campaigns from "./Campaigns";

const page = () => {
   const [filter,setFilter] = useState('') ; 
   const [campaigns,setCampaigns] = useState<Campaign[]>([]) ;
   const {query} = useCampaignsQuery() ; 

   if(query.status === 'pending') {  
    return ( <Loading /> ) 
   }
   else if ( query.status === 'error') {  
  }
   else {  
    const campaigns : Campaign[] = query.data ;
    return ( <Campaigns  campaigns={campaigns} />  )
   }
}
 
export default page