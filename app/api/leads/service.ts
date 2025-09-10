import { db } from "@/db/instance";

export const nextLeadPage = async (cursor:number  , pagesize = 100 ) => { 
    const leads  = await db
                         .query
                         .lead
                         .findMany( 
                            { with : { 
                                campaign : { 
                                    columns : { 
                                        id : true , 
                                        name : true 
                                    }
                                }
                              } 
                            }
                          )
    return leads ; 
}   