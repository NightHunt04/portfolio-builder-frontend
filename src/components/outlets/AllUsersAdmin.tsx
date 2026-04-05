import { usePortfolioContext } from "@/context/PortfolioContext"
import { getAllUsers } from "@/utils/getAllUsers"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { Globe, RefreshCw } from "lucide-react"
import { useUser } from "@clerk/clerk-react"

export default function AllUsersAdmin() {
    const context = usePortfolioContext()
    const { user } = useUser()
    const [loader, setLoader] = useState(false)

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
        context?.setCurrentPage('allusers')

        if (user?.publicMetadata.role !== 'admin') return
        if (context?.allUsers && context?.allUsers.length > 0) return

        fetchAllUsers()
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
                            All Users
                        </p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                            All users details
                        </p>
                    </div>
                    <button onClick={fetchAllUsers} className="bg-green-300/30 hover:cursor-pointer hover:bg-green-300/50 hover:dark:bg-green-800/50 text-sm font-medium dark:bg-green-800/30 text-green-500 px-3 py-1 rounded-md flex items-center justify-center gap-1">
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
                                <th className="px-4 py-3">Clerk ID</th>
                                <th className="px-4 py-3">Name</th>
                                <th className="px-4 py-3">Email</th>
                                <th className="px-4 py-3">Username</th>
                                <th className="px-4 py-3">Deployed</th>
                                <th className="px-4 py-3">Created At</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y w-full divide-gray-200 dark:divide-neutral-700">
                        {!loader && context?.allUsers && context?.allUsers?.length > 0 && context?.allUsers?.map((user, index) => (
                            <tr key={index} className="hover:bg-gray-50 font-mono dark:hover:bg-neutral-800">
                                <td className="px-4 py-2 truncate">{index + 1}</td>
                                <td className="px-4 py-2 truncate">{user._id.slice(0, 8)}...{user._id.slice(-8)}</td>
                                <td className="px-4 py-2 truncate">{user.clerkUserId.slice(0, 8)}...{user.clerkUserId.slice(-8)}</td>
                                <td className="px-4 py-2 truncate">{user.name.firstName} {user.name.lastName}</td>
                                <td className="px-4 py-2 truncate">{user.email}</td>
                                <td className="px-4 py-2 truncate">{user.username ?? "-"}</td>
                                <td className="px-4 py-2 truncate">{user.deployed.length}</td>
                                <td className="px-4 py-2 truncate">{new Date(user.createdAt).toLocaleString()}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>}
    </div>
  )
}
