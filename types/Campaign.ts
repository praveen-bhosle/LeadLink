import { Lead } from "./Lead"

export type Campaign = { 
    id         : number , 
    name       : string , 
    status     : string ,
    leads      : Lead[]  , 
    connected? : number , 
    total?     : number , 
    converted? : number , 
    declined?  : number , 
    pending?   : number 
} 