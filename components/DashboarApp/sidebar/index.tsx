import { Button } from "@/components/ui/button"
import { Sheet, SheetTrigger, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { Construction, Indent, Package, PanelBottom, UserCircle } from "lucide-react"
import Link from "next/link"

export default function SIdebar() {
    return(
    <div className="flex w-full flex-col bg-muted/40">
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
            <header className="sticky top-0 z-30 flex h-14 items-center px-4 border-b bg-background gap-4 sm:static
            sm:h auto sm:border-0 sm:bg-transparent sm:px-6">
                <Sheet>
                <SheetTrigger asChild  >
                        <Button size="icon" variant={"outline"}  className="">
                            <PanelBottom /> 
                            <span className="sr-only">Abrir</span>
                        </Button>
                    </SheetTrigger>

                    <SheetContent className="">
                        <SheetTitle asChild>
                           <Link href='#'>
                                Bi na Banda                   
                           </Link>
                        </SheetTitle>
                      
                    </SheetContent>
                </Sheet>

            </header>

        </div>
    </div>
       
     )
}