import { NextRequest, NextResponse } from "next/server";
import { getCampaign } from "../service";


export async function GET(request : NextRequest  ) {
    const searchParams = request.nextUrl.searchParams ; 
    const id = searchParams.get('id') ; 
    const parsedId = parseInt(id!.toString()!) ; 
    const campaign = await getCampaign(parsedId) ;
    return NextResponse.json(campaign) ;   
}