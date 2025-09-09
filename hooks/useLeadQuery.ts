import { useQuery} from '@tanstack/react-query' ; 

const getLead = async () => { 
    const leads = await fetch('api/lead').then(res => res.json()) ; 
    return leads ; 
}

export const useLeadQuery = () => { 
    const query = useQuery( { queryKey : ['leads'] , queryFn : getLead }) ;  
    return {query} ;  
}