import { Iestatistica } from "@/typesAndInterfaces/DashboarApp/interfaces"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Users, Users2, icons } from "lucide-react"
export default async function CidadoasInfo() {
 try{
    const response = await fetch('http://localhost:3000/api/DashboardApp/estatisticas')
    const data: Iestatistica = await response.json()
    const valor = (data.totalCidadaosComBi * 100)/data.totalCidadaos

    return(<>
     
        <div className=" grid grid-cols-2 items-center max-w-[700px] justify-center gap-4">
            <Card className="max-w-[300px] w-full">
                <CardHeader className="flex flex-col items-center text-center">
                      <div className=" flex items-center justify-center">
                            <CardTitle className="text-gray-900 text-1xs sm:text-1xl">
                                Total de Cidadãos
                            </CardTitle>
                      </div>
                      <CardDescription>
                        <p>Total de cidadãos analizados</p>
                    </CardDescription>
                </CardHeader>
                

                    <CardContent>
                        <div className="flex text-center text-xl font-black items-center justify-center ">
                            {data.totalCidadaos}
                        </div>
                    </CardContent>
            </Card>
        
            <Card className="max-w-[250px] w-full">
                <CardHeader className="flex flex-col items-center text-center">
                      <div className=" flex items-center justify-center">
                            <CardTitle className="text-gray-900 text-1xs sm:text-1xl">
                                Com o Bi
                            </CardTitle>
                      </div>
                      <CardDescription>
                        <p>Total de cidadãos com BI</p>
                    </CardDescription>
                </CardHeader>
                

                    <CardContent>
                        <div className="flex text-center text-xl font-black items-center justify-center text-green-600">
                        {data.totalCidadaosComBi}
                        </div>
                    </CardContent>
            </Card>
            <Card className="max-w-[250px] w-full">
                <CardHeader className="flex flex-col items-center text-center">
                      <div className=" flex items-center justify-center">
                            <CardTitle className="text-gray-900 text-1xs sm:text-1xl">
                                Sem o Bi
                            </CardTitle>
                      </div>
                      <CardDescription>
                        <p>Total de cidadãos sem BI</p>
                    </CardDescription>
                </CardHeader>
                

                    <CardContent>
                        <div className="flex text-center text-xl font-black items-center justify-center  text-red-600">
                            {data.totalCidadaosSemBi}
                        </div>
                    </CardContent>

                    
            </Card>


            <Card className="max-w-[250px] w-full">
                <CardHeader className="flex flex-col items-center text-center">
                      <div className=" flex items-center justify-center">
                            <CardTitle className="text-gray-900 text-1xs sm:text-1xl">
                            Percentagem de Pessoas com Bi
                            </CardTitle>
                      </div>
                      <CardDescription>
                        <p></p>
                    </CardDescription>
                </CardHeader>
                

                    <CardContent>
                        <div className="flex text-center text-xl font-black items-center justify-center  text-cyan-950">
                            {valor} <span>%</span>
                        </div>
                    </CardContent>

                    
            </Card>
        
        </div>
    </>)
    } catch(errror: any) {
        return(<>
            <div>{errror}</div>
        </>)

    }
    
}