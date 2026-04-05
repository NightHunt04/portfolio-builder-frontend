
import { CirclePlus, Globe, ChartBar, BookOpen, User, PanelTop, ChartArea } from "lucide-react"
import { Button } from "../ui/button"
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuItem,
//     DropdownMenuLabel,
//     DropdownMenuSeparator,
//     DropdownMenuTrigger,
//   } from "@/components/ui/dropdown-menu"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useUser } from "@clerk/clerk-react"
import { usePortfolioContext } from "@/context/PortfolioContext"
import { useNavigate } from "react-router-dom"

export default function Sidebar() {
    const { user } = useUser()
    const context = usePortfolioContext()
    const navigate = useNavigate()

  return (
    <div className="w-[17vw] relative border-r dark:border-neutral-800 border-neutral-200 h-full flex flex-col items-start justify-start">
        <div className="w-full p-3 text-sm flex flex-col items-start justify-start">
            <div className="w-full flex flex-col items-start justify-start">
                <p className="font-medium text-xs text-neutral-400">Workflow</p>
            </div>
            <Button onClick={() => {
                navigate(`/${user?.id}/create`)
                context?.setCurrentPage('createPortfolio')
            }} variant={"ghost"} className={`w-full mt-1 flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'createPortfolio' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <CirclePlus className="w-4 h-4"/>
                <p className="font-semibold">Create</p>
            </Button>
            <Button onClick={() => {
                navigate(`/${user?.id}/deployed`)
                context?.setCurrentPage('deployed')
            }} variant={"ghost"} className={`w-full flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'deployed' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <Globe className="w-4 h-4"/>
                <p className="font-semibold">Deployed</p>
            </Button>
            <Button onClick={() => {
                navigate(`/${user?.id}/analytics`)
                context?.setCurrentPage('analytics')
            }} variant={"ghost"} className={`w-full flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'analytics' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <ChartBar className="w-4 h-4"/>
                <p className="font-semibold">Analytics</p>
            </Button>
            {/* <Button onClick={() => {
                navigate(`/${user?.id}/blogs`)
                context?.setCurrentPage('blogs')
            }} variant={"ghost"} className={`w-full flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'blogs' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <Book className="w-4 h-4"/>
                <p className="font-semibold">Blogs</p>
            </Button> */}
        </div>

        {/* <div className="absolute bottom-0 w-full p-3">
            <DropdownMenu>
                <DropdownMenuTrigger className="hover:cursor-pointer outline-none">
                    <div className="flex items-center justify-center gap-2">
                    <Avatar>
                        <AvatarImage className="outline-none border-none" src={user?.imageUrl} />
                        <AvatarFallback>{user?.fullName?.split(' ').map(name => name.charAt(0).toUpperCase()).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col items-start justify-center">
                            <p className="text-sm font-semibold">{user?.fullName}</p>
                            <p className="text-xs text-neutral-600 dark:text-neutral-400">{user?.emailAddresses[0].emailAddress}</p>
                        </div>
                    </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-52 ml-2">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Billing</DropdownMenuItem>
                    <DropdownMenuItem>Team</DropdownMenuItem>
                    <DropdownMenuItem>Subscription</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div> */}
        <div className="w-full p-3 text-sm flex flex-col items-start justify-start">
            <div className="w-full flex flex-col items-start justify-start">
                <p className="font-medium text-xs text-neutral-400">Document</p>
            </div>
            <Button onClick={() => {
                navigate(`/${user?.id}/docs`)
                context?.setCurrentPage('docs')
            }} variant={"ghost"} className={`w-full mt-1 flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'docs' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <BookOpen className="w-4 h-4"/>
                <p className="font-semibold">Docs</p>
            </Button>
        </div>
        <div className="w-full p-3 text-sm flex flex-col items-start justify-start">
            <div className="w-full flex flex-col items-start justify-start">
                <p className="font-medium text-xs text-neutral-400">User</p>
            </div>
            <Button onClick={() => {
                navigate(`/${user?.id}/details`)
                context?.setCurrentPage('details')
            }} variant={"ghost"} className={`w-full mt-1 flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'details' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <User className="w-4 h-4"/>
                <p className="font-semibold">Details</p>
            </Button>
        </div>
        {user?.publicMetadata.role === 'admin' && 
            <div className="w-full p-3 text-sm flex flex-col items-start justify-start">
            <div className="w-full flex flex-col items-start justify-start">
                <p className="font-medium text-xs text-neutral-400">Admin</p>
            </div>
            <Button onClick={() => {
                navigate(`/${user?.id}/admin/dashboard`)
                context?.setCurrentPage('dashboard')
            }} variant={"ghost"} className={`w-full mt-1 flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'dashboard' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <ChartArea className="w-4 h-4"/>
                <p className="font-semibold">Dashboard</p>
            </Button>
            <Button onClick={() => {
                navigate(`/${user?.id}/admin/all-deployed`)
                context?.setCurrentPage('alldeployed')
            }} variant={"ghost"} className={`w-full mt-1 flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'alldeployed' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <Globe className="w-4 h-4"/>
                <p className="font-semibold">All Deployed</p>
            </Button>
            <Button onClick={() => {
                navigate(`/${user?.id}/admin/all-users`)
                context?.setCurrentPage('allusers')
            }} variant={"ghost"} className={`w-full mt-1 flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'allusers' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <User className="w-4 h-4"/>
                <p className="font-semibold">All Users</p>
            </Button>
            <Button onClick={() => {
                navigate(`/${user?.id}/admin/templates`)
                context?.setCurrentPage('templates')
            }} variant={"ghost"} className={`w-full mt-1 flex items-center justify-start hover:cursor-pointer hover: gap-1 p-2 ${context?.currentPage === 'templates' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                <PanelTop className="w-4 h-4"/>
                <p className="font-semibold">Templates</p>
            </Button>
        </div>}
    </div>
  )
}
