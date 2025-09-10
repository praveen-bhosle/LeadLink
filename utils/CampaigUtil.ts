
import { useCampaignsQuery } from "../hooks/useCampaignsQuery"
import { Campaign } from "../types/Campaign";

export const getCampaigns = () => { 
    const {query} = useCampaignsQuery() ;
    return query ; 
}

export const updateLeadData =  (campaigns : Campaign[]) =>  { 
    campaigns.forEach ( campaign =>   { 
        const leadData = leadStatus(campaign) ; 
        Object.assign(campaign,leadData) ; 
    })
}

const leadStatus = ( campaign : Campaign) => { 
    let converted = 0 ;
    let declined  = 0 ; 
    let pending   = 0 ; 
    let connected = 0 ;  
    let total     = 0 ; 
    if(campaign.lead) 
    for (  const lead of campaign.lead ) { 
        if(lead.connected) connected++ ; 
        if( lead.status === 'Pending' ) pending++ ;
        else if(lead.status === 'Declined' ) declined++ ; 
        else converted++ ;
        total++ ;
    }
    return { converted  , pending , declined , total , connected } ; 
}