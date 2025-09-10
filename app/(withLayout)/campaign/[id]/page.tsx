"use client"

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import Loading from "./Loading";
import Campaigns from "./Campaign";
import { Campaign } from "@/types/Campaign";

const fetchCampaign =  async (id:string) => { 
  const campaign = await fetch(`/api/campaigns/byId?id=${id}`).then(res=>res.json());
  return campaign ; 
}

const page = () => {
  const {id} = useParams() ;  
  const idString = id?.toString() ;
  const query = useQuery( {  queryKey : ['campaigns' ,idString] , queryFn : () =>  fetchCampaign(idString!)})  
   if(query.status === 'pending') {  
    return ( <Loading /> ) 
   }
   else if ( query.status === 'error') {  
    <div> Error loading campaigns</div>
   }
   else {  
    const campaign  : Campaign = query.data ; 
    return ( <Campaigns campaign={campaign}  />  )
   }
}

export default page