import { NextResponse } from "next/server";
import { cidadaos } from "@/datas/cidadaos";

export async function GET() {
    return NextResponse.json(cidadaos, {status: 200})
}

