import { NextRequest, NextResponse } from "next/server";
import { getCampaigns } from "./service";

export async function GET(request : NextRequest) {
    const campaigns = await getCampaigns() ; 
    return NextResponse.json(campaigns) ; 
}