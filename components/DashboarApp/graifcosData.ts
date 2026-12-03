import { ISondagem } from "@/typesAndInterfaces/DashboarApp/interfaces";

const response =  await fetch('/api/DashboardApp/grafico/')
export const dataGraficos: Array<ISondagem> = await response.json()

