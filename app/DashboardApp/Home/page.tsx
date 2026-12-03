import CidadoasInfo from "@/components/DashboarApp/cidadaosInfo"
import Grafico from "@/components/DashboarApp/grafico"
import Link from "next/link"
import { Github } from "lucide-react"


export default async function DashboarApp() {  
    try{
        return(
       <>
       
          <div className="w-full h-screen  bg-orange-900/10 ">
          <div className="flex px-5 py-6 border border-b-neutral-800/10 justify-between items-center h-15 bg-white">
            <p className="font-semibold text-orange-700">BI DA BANDA</p>
            <div>
              <Link href="https://github.com/pedro-nguinamau" className="bg-orange-700 flex text-white rounded-full py-2 px-3 gap-1 items-center">
               <Github size={17} /><span><p className="text-1xl">Github</p></span>
              </Link>
            </div>
          </div>
          <div className=" max-w-[1180px]  bg-white mx-auto h-[calc(100vh-60px)] ">
         
         <div className="px-5 flex justify-between items-center">
            <h1 className="sm:text-3lg py-3 text-2xl text-neutral-900 font-bold ">Painel de Análise: Bairro Sapu</h1>
           
        
         </div>
              
              <div className="grid md:grid-cols-2 max-w-[900px] mx-auto gap-4 px-4 justify-center">
              <CidadoasInfo />
               <Grafico />
          
              </div>
              <div  className="px-5 mt-2 py-6">
                <h2 className="font-black">Dados das sondagens dos ultimos meses</h2>
                <p>Cidadãos sem Bi <span className=" ml-1 bg-red-600 px-[7px]  "></span></p>
                <p className="font-">Cidadãos com Bi <span className=" ml-1 bg-green-600 px-[7px]  "></span></p>
              </div>
          
          </div>
     
          
          </div>
          
       
       
       </>
          )
      } catch(errror) {
        console.log(errror)
      } 

 
}

