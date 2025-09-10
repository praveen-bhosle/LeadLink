"use client" 
import { useCampaignsQuery } from "@/hooks/useCampaignsQuery";
import { Campaign } from "@/types/Campaign";
import Loading from "./Loading";
import Campaigns from "./Campaigns";

const page = () => {
   const {query} = useCampaignsQuery() ;  
   if(query.status === 'pending') {  
    return ( <Loading /> ) 
   }
   else if ( query.status === 'error') { 
      return (<div> Error </div>)  
   }
   else {  
    const campaigns : Campaign[] = query.data ;
    return ( <Campaigns  campaigns={campaigns} />  )
   }
}
 
export default page 