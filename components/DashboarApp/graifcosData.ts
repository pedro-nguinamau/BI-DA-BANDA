import { ISondagem } from "@/typesAndInterfaces/DashboarApp/interfaces";

const response =  await fetch('http://localhost:3000/api/DashboardApp/grafico')
export const dataGraficos: Array<ISondagem> = await response.json()

