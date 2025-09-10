import { db } from "@/db/instance"

export const getCampaigns = async () => { 
    const campaigns = await db.
                            query.
                            campaign.
                            findMany({ 
                                with : { 
                                    lead : { 
                                        columns : { 
                                            id : true , 
                                            status : true , 
                                            connected : true
                                        }
                                    }
                                }
                            }) 
    return campaigns ; 
}

export const getCampaign = async (id : number) => { 
    const campaign = await db.
                            query.
                            campaign.
                            findFirst({
                                where : (campaign,{eq}) => (eq(campaign.id,id)) ,  
                                with : { 
                                    lead : { 
                                        columns : { 
                                            id : true , 
                                            status : true , 
                                            connected : true
                                        }
                                    }
                                }
                            }) 
    return campaign ; 
}