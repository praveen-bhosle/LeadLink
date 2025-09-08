import { db } from "@/src/db/instance";
import { NextRequest, NextResponse } from "next/server";
import { nextLeadPage } from "./service";


export async function GET(request :NextRequest) { 
    const searchParams = request.nextUrl.searchParams ;
    const cursorParam = searchParams.get('cursor') ;
    const cursor = cursorParam ? parseInt(cursorParam) : 1 ;  
    const leads = await nextLeadPage(cursor) ; 
    return NextResponse.json(leads) ; 
}