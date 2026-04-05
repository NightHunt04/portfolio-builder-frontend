import Balancer from "react-wrap-balancer"
import { ReceiptText, LayoutTemplate, Pencil, Globe, MoveRight } from "lucide-react"
import { Button } from "../ui/button"
import Blob from "../blob/Blob"
import { Coolshape } from 'coolshapes-react'
import { useNavigate } from "react-router-dom"
import { useClerk } from "@clerk/clerk-react"
import { usePortfolioContext } from "@/context/PortfolioContext"

export default function Landing() {
    const navigate = useNavigate()
    const { openSignIn, isSignedIn } = useClerk()
    const context = usePortfolioContext()

  return (
    <div className="w-full h-full select-none relative z-0 flex mt-10 font-inter flex-col items-center gap-5 justify-start">
        {/* <Blob gradient="from-yellow-500/70 to-yellow-500/70" className="right-[25%] top-[15%] z-[-1] blur-[87px]" size="w-64 h-64" speed={1.5} duration={20}/> */}
        <Blob gradient="from-blue-700 to-orange-700 dark:from-blue-500/70 dark:to-orange-500/70" className="right-[60%] top-[1%] z-[-1]" size="w-64 h-64" speed={1.5} duration={20}/>

        <div className="max-w-3xl flex flex-col items-center text-center justify-center gap-2">
            <p className="text-5xl md:text-6xl font-extrabold">
                <Balancer>Build your personal portfolio site.</Balancer>
            </p>
            {/* <p className="text-md text-white md:text-lg p-2 bg-gradient-to-r from-[#30E8BF] to-[#FF8235] border-neutral-600 dark:border-neutral-200 rounded-md font-semibold italic"><Balancer>Smarter. Faster. Beautiful.</Balancer></p> */}
            <p className="text-xs max-w-xs md:max-w-md mt-2 text-neutral-600 dark:text-neutral-400 md:text-sm font-medium"><Balancer>Craft stunning portfolios with AI. <br />Edit in real time, customize everything, and deploy in one click.</Balancer></p>
        </div>
        <div className="mt-3 z-10 md:mt-5 text-white font-semibold md:h-44 text-xs md:text-sm flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3">
            <div className="flex w-full items-center gap-2 md:gap-3">
                <div className="w-full p-6 hover:-translate-y-0.5 transition-all duration-300 md:p-10 md:w-44 h-full text-center gap-2 bg-gradient-to-tr from-yellow-500/90 to-orange-500/90 dark:from-yellow-500 dark:to-orange-500 flex flex-col items-center justify-center rounded-md shadow-xl">
                    <ReceiptText className="w-10 h-10"/>
                    <p className="max-w-32">
                        <Balancer>1. Enter your details</Balancer>
                    </p>
                </div>
                <div className="w-full p-6 hover:-translate-y-0.5 transition-all duration-300 md:p-10 md:w-44 h-full text-center gap-2 bg-gradient-to-tr from-red-500/90 to-orange-500/90 dark:from-red-500 dark:to-orange-500 flex flex-col items-center justify-center rounded-md shadow-xl">
                    <LayoutTemplate className="w-10 h-10"/>
                    <p className="max-w-32">
                        <Balancer>2. Choose a template</Balancer>
                    </p>
                </div>
            </div>
            <div className="flex w-full items-center gap-2 md:gap-3">
                <div className="w-full p-6 hover:-translate-y-0.5 transition-all duration-300 md:p-10 md:w-44 h-full text-center gap-2 bg-gradient-to-tr from-green-500/90 to-orange-500/90 dark:from-green-500 dark:to-orange-500 flex flex-col items-center justify-center rounded-md shadow-xl">
                    <Pencil className="w-10 h-10"/>
                    <p className="max-w-32">
                        <Balancer>3. Customize your portfolio</Balancer>
                    </p>
                </div>
                <div className="w-full p-6 hover:-translate-y-0.5 transition-all duration-300 md:p-10 md:w-44 h-full text-center gap-2 bg-gradient-to-tr from-blue-500/90 to-orange-500/90 dark:from-blue-500 dark:to-orange-500 flex flex-col items-center justify-center rounded-md shadow-xl">
                    <Globe className="w-10 h-10"/>
                    <p className="max-w-32">
                        <Balancer>4. Deploy your portfolio</Balancer>
                    </p>
                </div>
            </div>
        </div>
        <Button onClick={() => isSignedIn ? navigate(`/${context?.userAccount?.id}/create`) : openSignIn()} variant={"outline"} className="flex shadow-md mt-7 font-semibold items-center gap-2 hover:cursor-pointer"><Coolshape type="star" index={9} noise={true} size={4} /> Generate portfolio site <MoveRight className="w-4 h-4"/></Button>
    </div>
  )
}
