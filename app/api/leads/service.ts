import { db } from "@/db/instance";
import { campaign, lead } from "@/db/schema";
import { asc, eq, gt } from "drizzle-orm";

export const nextLeadPage = async (cursor?:number  , pagesize = 100 ) => { 
    const leads  = await db
                        .select({
                            lead_id : campaignToLead.leadId , 
                            lead_name : lead.full_name , 
                            lead_company : lead.company , 
                            lead_status : lead.status , 
                            campaign_name : campaign.name , 
                            campaign_id : campaignToLead.campaignId 
                        })
                        .from(campaignToLead)
                        .innerJoin(lead,eq(campaignToLead.leadId,lead.id)) 
                        .innerJoin(campaign,eq(campaignToLead.campaignId,campaign.id))
                        .where(cursor ? gt( campaignToLead.id , cursor  ) : undefined ) 
                        .limit(pagesize)
                        .orderBy(asc(lead.id))    
    return leads ; 
}   