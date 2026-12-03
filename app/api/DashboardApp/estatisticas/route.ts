import { cidadaos } from "@/datas/cidadaos";
import { NextResponse } from "next/server";
import { Iestatistica } from "@/typesAndInterfaces/DashboarApp/interfaces";
export async function GET() {


    let totalCidaos = cidadaos.length
    let totalCidadaosSemBi = cidadaos.filter(c => c.BIstatus === 'Off').length
    let totalCidadaosComBi = totalCidaos - totalCidadaosSemBi

    const data: Iestatistica = {
        totalCidadaos: totalCidaos,
        totalCidadaosSemBi: totalCidadaosSemBi,
        totalCidadaosComBi: totalCidadaosComBi        
    }
    return  NextResponse.json(data, { status: 200})

    
}