import { usePortfolioContext } from "@/context/PortfolioContext"
import { deleteDeployed } from "@/utils/deleteDeployed"
import { getDeploymentLogs } from "@/utils/getDeploymentLogs"
import { AlertCircle, Globe, Loader2 } from "lucide-react"
import { 
    Dialog, 
    DialogClose,
    DialogContent, 
    DialogDescription, 
    DialogFooter, 
    DialogHeader, 
    DialogTitle, 
    DialogTrigger 
} from "@/components/ui/dialog"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"


export default function Deployed() {
    const context = usePortfolioContext()
    const scrollRef = useRef<HTMLDivElement>(null)
    const [deleteLoader, setDeleteLoader] = useState(false)

    const fetchDeployedLogs = async () => {
        if (!context?.deployed?.sessionId) return
        const deployedLogs = await getDeploymentLogs(context?.deployed?.sessionId!)
        if (!deployedLogs.success) {
            toast.error(deployedLogs.message)
            return
        }
        console.log('DPELOYED LOGS', deployedLogs)
        context?.setDeployedLogs(deployedLogs.deploymentLogs)
    }

    function convertTimestampToReadableDate(timestamp: number): string {
        const date = new Date(timestamp)
        return date.toLocaleString()
    }

    const handleDeleteDeployed = async () => {
        if (!context?.deployed?.sessionId) return

        setDeleteLoader(true)
        const deletedDeployed = await deleteDeployed(context?.deployed?.sessionId!)
        if (!deletedDeployed.success) {
            toast.error(deletedDeployed.message)
            return
        }

        setDeleteLoader(false)
        toast.success(deletedDeployed.message)
        context?.setDeployed(null)
        context?.setDeployedLogs([])
    }

    useEffect(() => context?.setCurrentPage('deployed'), [])
    
    useEffect(() => {
        if (context?.deployedLogs?.length! > 0) return
        fetchDeployedLogs()
    }, [context?.deployed])
  return (
    <div className="w-full h-full flex flex-col items-start justify-start">
        <div className="w-full flex items-start p-3 justify-between border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-start justify-between w-full">
                <div className="flex flex-col items-start justify-start">
                    <p className="font-bold text-lg flex items-center justify-center gap-1">
                    <Globe className="w-5 h-5" strokeWidth={2} />
                        Deployed
                    </p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">
                        Deployment logs and deployed site's details
                    </p>
                </div>
            </div>
        </div>
        <div className="w-full flex flex-col overflow-y-auto h-full items-start justify-start p-3">
            {!context?.deployed && 
                <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                    <p className="text-neutral-900 flex items-center justify-center gap-1 p-2 rounded-md border border-neutral-200 dark:border-neutral-800 font-medium text-sm dark:text-neutral-200"><AlertCircle className="w-4 h-4" /> No deployed site found</p>
                    <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">You haven't deployed any site yet</p>
                </div>}
            {context?.deployed && 
                <div className="w-full h-full flex flex-col items-start justify-start gap-3">
                    {/* <div className="w-full flex flex-col items-start p-3 rounded-md border border-neutral-200 dark:border-neutral-800 justify-start gap-1">
                        <p className="font-semibold text-neutral-900 dark:text-neutral-50">Deployed Site</p>
                        <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">Click on the below frame to redirect</p>
                        <div className="w-full h-full flex items-center justify-center">
                            <iframe src={`https://${context?.deployed.deployedUrl}`} className="w-full h-full" />
                        </div>
                    </div> */}

                    <div className="w-full h-full text-sm flex p-3 rounded-md border border-neutral-200 dark:border-neutral-800 flex-col items-start justify-start gap-2">
                        <p className="font-semibold text-neutral-900 dark:text-neutral-50">Deployed Site Details</p>
                        <div className="flex flex-col text-xs items-start justify-start gap-4 mt-3">
                            <p className="text-neutral-400">Deployment ID <span className="font-medium block mt-1 text-neutral-900 dark:text-neutral-100">{context?.deployed._id}</span></p>
                            <p className="text-neutral-400">Deployed Project Name <span className="font-medium block mt-1 text-neutral-900 dark:text-neutral-100">{context?.deployed.projectName}</span></p>
                            <p className="text-neutral-400">Deployment URL Alias
                            <span className="block mt-1 font-medium">
                                <a href={`https://${context?.deployed.alias}`} target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-blue-500 hover:underline">
                                    https://{context?.deployed.alias}
                                    </a>
                                </span>
                            </p>
                            <p className="text-neutral-400">Deployed On <span className="block font-medium mt-1 text-neutral-900 dark:text-neutral-100">{context?.deployed.createdAt}</span></p>
                        </div>
                    </div>

                    <div className="w-full h-full text-sm flex p-3 rounded-md border border-neutral-200 dark:border-neutral-800 flex-col items-start justify-start gap-1">
                        <p className="text-red-500 font-semibold">Delete Deployed Site</p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">This will remove the deployed site from the internet. This action cannot be undone</p>
                        <Dialog>
                            <DialogTrigger asChild>
                                <button className="w-full mt-2 p-2 hover:cursor-pointer flex items-center justify-center transition-all duration-200 hover:bg-red-500 hover:text-white rounded-md border border-red-500 text-red-500 font-medium">{deleteLoader ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Delete'}</button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Delete Deployed Site</DialogTitle>
                                    <DialogDescription>
                                        This will remove the deployed site from the internet. This action cannot be undone
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <button onClick={handleDeleteDeployed} className="w-full mt-2 p-2 hover:cursor-pointer transition-all duration-200 hover:bg-red-500 hover:text-white rounded-md border border-red-500 text-red-500 font-medium">Delete</button>
                                    </DialogClose>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="w-full h-full flex items-start justify-start">
                        <div className="w-full h-full flex flex-col items-start justify-start gap-2 p-3 rounded-md border border-neutral-200 dark:border-neutral-800">
                            <p className="font-semibold text-sm text-neutral-900 dark:text-neutral-50">Deployment Logs</p>
                            <div className="w-full h-full flex flex-col items-start justify-start gap-5">
                            {context?.deployedLogs && context?.deployedLogs.length > 0 && 
                                <div className="w-full h-full font-embed overflow-y-auto flex flex-col bg-black rounded-md text-white p-3 items-start justify-start gap-1">
                                    {context?.deployedLogs.map((log, index) => (
                                        <div key={index} className="w-full p-3 flex flex-col items-start text-xs font-medium justify-start gap-2">
                                            <p className="text-neutral-400 font-normal">{log.serial}</p>
                                            <div className="w-full flex items-center justify-between">
                                                <p className={`${log.text.trim() === 'Deployment completed' ? 'text-green-500' : ''}`}>{log.text}</p>
                                                <p>{convertTimestampToReadableDate(log.date)}</p>
                                            </div>
                                        </div>
                                    ))}
                                    <div ref={scrollRef}></div>
                                </div>}
                            {!context?.deployedLogs && context?.deployedLogs?.length === 0 && 
                                <div className="w-full h-full flex items-center justify-center">
                                    <p className="text-neutral-600 dark:text-neutral-400 text-sm font-medium">No deployment logs found</p>
                                </div>}
                            </div>
                        </div>
                    </div>
                </div>}
                
        </div>     
    </div>
  )
}
