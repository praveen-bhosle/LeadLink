import { db } from "./instance.js";
import {seed} from 'drizzle-seed' ; 
import { campaign,  lead  } from "./schema.js";
async function seedDB() { 
    await seed(db, {campaign}, { count: 100 });
    const campaignList = await db.select().from(campaign) ; 
    const leadList = await db.select().from(lead) ;
}

seedDB() ;