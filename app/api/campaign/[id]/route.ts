import { NextRequest, NextResponse } from "next/server";
import { getCampaign } from "../service";
import { useParams } from "next/navigation";

export async function GET(request : NextRequest ) {
    const {id} = useParams() ; 
    const parsedId = parseInt(id!.toString()!) ; 
    const campaign = await getCampaign(parsedId) ;
    return NextResponse.json(campaign) ;   
}