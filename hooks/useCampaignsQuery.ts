import { useQuery} from '@tanstack/react-query' ; 

const fetchCampaigns = async () => { 
    const campaigns = await fetch('api/campaigns').then(res => res.json()) ; 
    return campaigns  ; 
}

export const useCampaignsQuery = () => { 
    const query = useQuery( { queryKey : ['campaigns'] , queryFn : fetchCampaigns }) ;  
    return {query} ;  
}

