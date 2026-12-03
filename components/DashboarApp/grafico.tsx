"use client"

// "use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import { ChartConfig, ChartContainer,} from "@/components/ui/chart"
import { dataGraficos } from "./graifcosData"
import { Card, CardDescription, CardHeader, CardTitle} from "../ui/card"


interface IchartData {
    mes: string,
    totComBi: number,
    totSemBi: number
}



const chartData: Array<IchartData> = [] 
dataGraficos.map((data) => (
    chartData.push({mes: data.mes, totComBi: data.totComBi, totSemBi: data.totSemBi})
))


const chartConfig = {
    totComBi: {
    label: "comBi",
    color: "#6bd14f",
  },
  totSemBi: {
    label: "semBi",
    color: "#d72009",
  },
} satisfies ChartConfig

export default function Grafico() {

      return (
    
            <Card className="w-full max-w-[450px]">

                <CardHeader className="flex flex-col items-center text-center">
                      <div className=" flex items-center justify-center">
                            <CardTitle className="text-gray-900 text-1xs sm:text-1xl">
                                Evolução Mensal
                            </CardTitle>
                      </div>
                     
                </CardHeader>
                


            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart data={chartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis 
                        dataKey="mes"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 3)} />

                    <Bar dataKey="totComBi" fill="var(--color-totComBi)" radius={0} width={5} />
                    <Bar dataKey="totSemBi" fill="var(--color-totSemBi)" radius={0} width={5}/>
                </BarChart>
                </ChartContainer>
            </Card>
      
        

  )

}