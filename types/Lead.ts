import { Campaign } from "./Campaign"

export type Lead  = { 
    id              : number , 
    full_name       : string , 
    email           : string , 
    company         : string , 
    status          : string , 
    linkedin_url    : string , 
    connected       : boolean,
    campaign_id     : string ,
    campaign        : Campaign ,
    lastContactDate : string ,
}