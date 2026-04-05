import { usePortfolioContext } from "@/context/PortfolioContext"
import { getAllDeployed } from "@/utils/getAllDeployed"
import { useUser } from "@clerk/clerk-react"
import { Globe, RefreshCw } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export default function AdminDeployedAll() {
    const { user } = useUser()
    const context = usePortfolioContext()
    const [loader, setLoader] = useState(false)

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

    useEffect(() => {
        context?.setCurrentPage('alldeployed')

        if (user?.publicMetadata.role !== 'admin') return
        if (context?.deployedAllAdmin && context?.deployedAllAdmin.length > 0) return

        fetchDeployedAll()
    }, [])

  return (
    <div className="w-full h-full flex flex-col items-start justify-start">
        {user?.publicMetadata.role === 'admin' && 
        <div className="w-full h-full flex flex-col items-start justify-start">
            <div className="w-full flex flex-col items-start p-3 justify-between border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-start justify-between w-full">
                    <div className="flex flex-col items-start justify-start">
                        <p className="font-bold text-lg flex items-center justify-center gap-1">
                        <Globe className="w-5 h-5" strokeWidth={2} />
                            Deployed All
                        </p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                            Deployment logs and deployed site's detailsnpmn
                        </p>
                    </div>
                    <button onClick={fetchDeployedAll} className="bg-green-300/30 hover:cursor-pointer hover:bg-green-300/50 hover:dark:bg-green-800/50 text-sm font-medium dark:bg-green-800/30 text-green-500 px-3 py-1 rounded-md flex items-center justify-center gap-1">
                        <RefreshCw className="w-4 h-4" strokeWidth={2} />
                        Refresh
                    </button>
                </div>
            </div>
            <div className="w-full p-3 flex items-center justify-center">
                <div className="overflow-x-auto w-full shadow-md rounded-md border border-gray-200 dark:border-neutral-700">
                    <table className="w-full divide-y divide-gray-200 dark:divide-neutral-700 text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300">
                            <tr>
                                <th className="px-4 py-3">#</th>
                                <th className="px-4 py-3">ID</th>
                                <th className="px-4 py-3">Alias</th>
                                <th className="px-4 py-3">Created At</th>
                                <th className="px-4 py-3">Project Name</th>
                                <th className="px-4 py-3">Session ID</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y w-full divide-gray-200 dark:divide-neutral-700">
                        {!loader && context?.deployedAllAdmin && context?.deployedAllAdmin?.length > 0 && context?.deployedAllAdmin?.map((deployed, index) => (
                            <tr key={index} className="hover:bg-gray-50 dark:hover:bg-neutral-800">
                                <td className="px-4 py-2 font-mono truncate">{index + 1}</td>
                                <td className="px-4 py-2 font-mono truncate">{deployed._id}</td>
                                <td className="px-4 py-2 font-mono truncate max-w-[350px] text-blue-600 dark:text-blue-400">
                                <a href={`https://${deployed.deployedUrl}`} target="_blank" rel="noopener noreferrer" className="underline">
                                {deployed.alias}
                                </a>
                                </td>
                                <td className="px-4 py-2">{new Date(deployed.createdAt).toLocaleString()}</td>
                                <td className="px-4 py-2 font-mono truncate max-w-[200px]">{deployed.projectName}</td>
                                <td className="px-4 py-2 font-mono truncate">{deployed.sessionId}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        }

        {/* <div className="flex flex-col items-start justify-start gap-1 w-full p-3">
                {context?.deployedAllAdmin?.map((deployed, index) => (
                    <div key={index} className="flex flex-col items-start justify-start gap-1 w-full">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">{deployed._id}</p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">{deployed.alias}</p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">{deployed.createdAt}</p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">{deployed.deployedUrl}</p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">{deployed.sessionId}</p>
                    </div>
                ))}
            </div>
        </div>} */}
        {user?.publicMetadata.role !== 'admin' && <div className="w-full flex items-center justify-center">
            <p className="text-neutral-600 dark:text-neutral-400">You are not authorized to view this page</p>
        </div>}
    </div>
  )
}
