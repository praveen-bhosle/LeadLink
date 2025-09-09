import { useQuery} from '@tanstack/react-query' ; 

const fetchCampaigns = async () => { 
    const campaigns = await fetch('api/campaign/all').then(res => res.json()) ; 
    return campaigns  ; 
}

export const useCampaignQuery = () => { 
    const query = useQuery( { queryKey : ['campaigns'] , queryFn : fetchCampaigns }) ;  
    return {query} ;  
}