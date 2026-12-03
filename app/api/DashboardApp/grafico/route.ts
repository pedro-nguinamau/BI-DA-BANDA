import sondagem from "@/datas/graficos";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        return NextResponse.json(sondagem, { status: 200})

    } catch (error) {
        console.log(error)
    }
    
}