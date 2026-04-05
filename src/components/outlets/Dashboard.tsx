import { usePortfolioContext } from "@/context/PortfolioContext"
import { getAllDeployed } from "@/utils/getAllDeployed"
import { useUser } from "@clerk/clerk-react"
import { ChartArea } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { DeployedChart } from "../charts/Graph"
import { Skeleton } from "../ui/skeleton"
import { getAllUsers } from "@/utils/getAllUsers"

export default function Dashboard() {
    const context = usePortfolioContext()
    const [loader, setLoader] = useState(false)
    const { user } = useUser()

    const fetchDeployedAll = async () => {
        setLoader(true)
        const response = await getAllDeployed()
        if (!response.success) {
            toast.error(response.message)
            return
        }
        context?.setDeployedAllAdmin(response.deployed)
        setLoader(false)
    }

    const fetchAllUsers = async () => {
        setLoader(true)
        const response = await getAllUsers()
        if (!response.success) {
            toast.error(response.message)
            return
        }
        context?.setAllUsers(response.users)
        setLoader(false)
    }

    useEffect(() => {
        context.setCurrentPage('dashboard')
        if (user?.publicMetadata.role !== 'admin') return
 
        fetchDeployedAll()
        fetchAllUsers()
        console.log(context?.deployedAllAdmin)
    }, [user])
  return (
    <div className="w-full h-full flex flex-col items-start justify-start">
        {user?.publicMetadata.role === 'admin' && 
        <div className="w-full flex flex-col items-start justify-start">
            <div className="w-full flex items-start p-3 justify-between border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-start justify-between w-full">
                    <div className="flex flex-col items-start justify-start">
                        <p className="font-bold text-lg flex items-center justify-center gap-1">
                        <ChartArea className="w-5 h-5" strokeWidth={2} />
                            Dashboard
                        </p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                            Admin dashboard
                        </p>
                    </div>
                </div>
            </div>
            <div className="w-full h-full flex flex-col items-start justify-start gap-1 p-3">
                {loader && 
                    <div className="w-full h-full flex flex-col items-start justify-start gap-3">
                        <div className="w-full flex items-center justify-center gap-3">
                            <Skeleton className="w-full h-[200px] rounded-md" />
                            <Skeleton className="w-full h-[200px] rounded-md" />
                        </div>
                        <div className="w-full flex items-center justify-center gap-3">
                            <Skeleton className="w-full h-[350px] rounded-md" />
                        </div>
                    </div>}
                {!loader && context?.deployedAllAdmin && context?.deployedAllAdmin?.length > 0 && 
                    <div className="w-full flex flex-col items-center justify-center gap-3">
                        <div className="w-full flex items-center justify-center gap-3">
                            <div className="text-sm flex-col gap-2  h-36 p-3 shadow-sm dark:text-neutral-200 flex items-center justify-center w-full bg-neutral-50 dark:bg-neutral-800 rounded-md">
                                <p className="text-4xl font-semibold text-neutral-800 dark:text-neutral-200">{context?.deployedAllAdmin?.length}</p>
                                <p className="text-md font-medium text-neutral-500 dark:text-neutral1-400">Total Deployments</p>
                            </div>
                            <div className="text-sm flex-col gap-2  h-36 p-3 shadow-sm dark:text-neutral-200 flex items-center justify-center w-full bg-neutral-50 dark:bg-neutral-800 rounded-md">
                                <p className="text-4xl font-semibold text-neutral-800 dark:text-neutral-200">{context?.allUsers?.length}</p>
                                <p className="text-md font-medium text-neutral-500 dark:text-neutral1-400">Total Users</p>
                            </div>
                        </div>

                        <DeployedChart data={context?.deployedAllAdmin!} />
                    </div>}
            </div>
        </div>
        }
    </div>
  )
}
