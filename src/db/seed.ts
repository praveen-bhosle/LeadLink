import { db } from "./instance.js";
import {seed} from 'drizzle-seed' ; 
import { campaign, campaignToLead, lead  } from "./schema.js";

async function seedDB() { 

    await seed(db, {campaign}, { count: 100 });
    await seed(db,{lead},{count:1000})  ; 
    const campaignList = await db.select().from(campaign) ; 
    const leadList = await db.select().from(lead) ;
    const campaignToLeadRows : {campaignId : number , leadId : number }[]  = [] ; 
    for(let i = 0 ; i < 2000 ; i++ ) { 
        console.log(i) ;
        const randonCampaign = campaignList[Math.floor(Math.random()*campaignList.length)] ;
        const randomLead     = leadList[Math.floor(Math.random()*leadList.length)] ;
        if(!campaignToLeadRows.some( r => r.campaignId === randonCampaign.id && r.leadId === randomLead.id ))  { 
            campaignToLeadRows.push( { campaignId : randonCampaign.id , leadId : randomLead.id } ) ; 
        }
    }
    console.log('x'); 
    await db.insert(campaignToLead).values(campaignToLeadRows) ; 
    console.log('x'); 
}

seedDB() ;