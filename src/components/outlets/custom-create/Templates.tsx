import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Funnel, MoveLeft } from "lucide-react"
import { useEffect, useState } from "react"
import { usePortfolioContext } from "@/context/PortfolioContext"
import { useNavigate } from "react-router-dom"
import { getBlobURL } from "@/utils/getBlobUrl"
import { getTemplates } from "@/utils/getTemplates"
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  } from "@/components/ui/pagination"
import { toast } from "sonner"
import { Skeleton } from "@/components/ui/skeleton"
import TemplateCard from "./TemplateCard"

export default function Templates() {
    const context = usePortfolioContext()
    const [search, setSearch] = useState('')
    const navigate = useNavigate()
    const [currentPage, setCurrentPage] = useState(1)
    const [loader, setLoader] = useState(false)
    const [totalPages, setTotalPages] = useState(0)

    const fetchTemplates = async ({ page = 1, limit = 6 }: { page?: number, limit?: number }) => {
        setLoader(true)
        const templates = await getTemplates({ page, limit })
        if (!templates.success) {
          toast.error('Failed to fetch templates')
          return
        }
        console.log('Templates done')
        context?.setTemplates(templates.templates)
        setTotalPages(templates.pagination.totalPages)
        setLoader(false)
    }

    useEffect(() => {
        fetchTemplates({ page: currentPage, limit: 6 })
    }, [currentPage])
    
  return (
    <div className="w-full h-full flex flex-col items-start justify-start">
        <div className="w-full flex items-start p-3 justify-between border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center justify-center gap-5">
                <div className="flex items-center justify-center">
                    <button onClick={() => context?.setCreateCurrentState('default')} className="hover:cursor-pointer p-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-all"><MoveLeft strokeWidth={3} className="w-5 h-5" /></button>
                </div>
                <div className="flex w-full flex-col items-start justify-start">
                    <p className="font-medium">Select template</p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300">Your details will be populated in the selected template</p>
                </div>
            </div>
            <div className="w-[40%] flex items-center justify-center">
                <DropdownMenu>
                    <DropdownMenuTrigger className="hover:cursor-pointer">
                        <Button variant={"outline"} className="flex w-full items-center text-xs gap-1 hover:cursor-pointer text-neutral-600 dark:text-neutral-300 py-2 px-3 rounded-md"><Funnel className="w-2 h-2" /> Filter</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-52 mr-2 mt-1 shadow-lg">
                        <DropdownMenuItem>
                            <div className="w-full flex flex-col items-start justify-start">
                            </div>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <div className="flex items-center w-full gap-1 px-4 text-xs justify-center">
                    <Input 
                        type="text" 
                        placeholder="Search templates ⌕"
                        className="w-full outline-none text-neutral-600 dark:text-neutral-300 bg-primary-foreground"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>
        </div>
        {loader && <div className="w-full h-full overflow-y-auto overflow-x-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start p-3 justify-start">
            {Array.from({ length: 9 }, (_, index) => (
                <Skeleton key={index} className="w-full rounded-md h-[570px]" />
            ))}
        </div>}
        {!loader && 
            <div className="flex flex-col overflow-x-hidden items-start justify-start w-full gap-2">
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start p-3 justify-start">
                {context?.templates.length > 0 && context?.templates?.map((template) => {
                    const miniSource = `
                        <html>
                            <head>
                                <style>
                                    body {
                                        zoom: 0.35; /* shrink to 25% */
                                        transform-origin: 0 0;
                                    }
                                </style>
                                <link rel="stylesheet" type="text/css" href="${getBlobURL(template.code.css, 'text/css')}"></link>
                                <script src="${getBlobURL(template.code.js, 'text/javascript')}"></script>
                            </head>
                            <body>
                                ${template.code.html || ''}
                            </body>
                        </html>
                    `
                    const source = `
                        <html>
                            <head>
                                <link rel="stylesheet" type="text/css" href="${getBlobURL(template.code.css, 'text/css')}"></link>
                                <script src="${getBlobURL(template.code.js, 'text/javascript')}"></script>
                            </head>
                            <body>
                                ${template.code.html || ''}
                            </body>
                        </html>
                    `
                    const miniUrl = getBlobURL(miniSource, 'text/html')
                    const url = getBlobURL(source, 'text/html')
                    return (
                        <div key={template._id} className="w-full rounded-md shadow-lg border border-neutral-300 dark:border-neutral-700 h-[570px] flex flex-col items-start justify-start">
                            <TemplateCard 
                                key={template._id}
                                template={template}
                                miniUrl={miniUrl}
                                url={url}
                                onSelect={() => {
                                    context?.setSelectedTemplateCode(miniSource)
                                    context?.setSelectedTemplateId(template._id)
                                    context?.setCreateCurrentState('default')
                                }}
                                onFillDetails={() => navigate(`/${context?.userAccount?.id}/details`)}
                            />
                            {/* <LazyIframe src={miniUrl} className="rounded-md p-1 w-full h-full" />
                            <div className="w-full flex flex-col border-t border-neutral-200 dark:border-neutral-700 items-start justify-start p-2">
                                <div className="w-full flex flex-col items-start justify-start">
                                    <p className="w-full font-semibold">{template.name}</p>
                                    <p className="w-full font-medium text-neutral-500 dark:text-neutral-400 text-xs">Number of user's using this template: {template.usageCount}</p>
                                    <div className="w-full flex items-center mt-2 font-semibold justify-center gap-1">
                                        <button onClick={() => window.open(url, '_blank')} className="flex items-center justify-center shadow-md text-center w-full px-3 py-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 bg-neutral-200 dark:bg-neutral-800 hover:cursor-pointer gap-1 my-2 text-xs"><Eye className="w-4 h-4" /> Preview</button>
                                        <Dialog>
                                            <DialogTrigger className="w-full">
                                                <button className="flex items-center justify-center shadow-md text-white text-center w-full px-3 py-2 rounded-md bg-green-500 hover:bg-green-500/80 hover:cursor-pointer gap-1 my-2 text-xs"><MousePointerClick className="w-4 h-4" /> Select</button>
                                            </DialogTrigger>
                                            <DialogContent className="w-full">
                                                <DialogHeader>
                                                <DialogTitle>Make sure you have filled all the details</DialogTitle>
                                                <DialogDescription className="w-full flex flex-col items-center justify-center gap-1">
                                                    <p className="text-neutral-500 dark:text-neutral-400">Make sure you have filled all the details in the form before selecting the template, as these details</p>
                                                    <p className="mt-3 text-black font-medium dark:text-white">Selected template: {template.name}</p>
                                                    <iframe src={miniUrl} className="w-[70%] rounded-md h-[380px]" title="template-preview" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                                                </DialogDescription>    
                                                </DialogHeader>
                                                <DialogFooter>
                                                    <DialogClose asChild>
                                                        <Button onClick={() => navigate(`/${context?.userAccount?.id}/details`)} variant="outline" className="hover:cursor-pointer">Fill Details</Button>
                                                    </DialogClose>
                                                    <DialogClose asChild>
                                                        <Button onClick={() => {
                                                            context?.setSelectedTemplateCode(miniSource)
                                                            context?.setSelectedTemplateId(template._id)
                                                            context?.setCreateCurrentState('default')
                                                        }} className="bg-green-500 hover:bg-green-500/80 hover:cursor-pointer text-white">Select & Continue</Button>
                                                    </DialogClose>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                    )
                })}
            </div>
            <div className="w-full flex py-10 items-center justify-center">
                <Pagination>
                    <PaginationContent className="gap-2">
                      {currentPage > 1 && <PaginationItem>
                        <PaginationPrevious className="hover:cursor-pointer hover:text-white hover:bg-[#272727] select-none" onClick={() => {
                          setCurrentPage(prev => prev - 1)
                        }} />
                      </PaginationItem>}
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <PaginationItem key={page} className="hover:cursor-pointer">
                          <PaginationLink isActive={currentPage === page} className={`bg-neutral-100 dark:bg-neutral-800 border rounded-md border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-900 dark:hover:bg-neutral-50 hover:dark:text-black hover:text-white ${currentPage === page ? 'bg-neutral-900 text-white dark:bg-neutral-50 dark:text-black' : ''}`} onClick={() => {
                            setCurrentPage(page)
                          }}>{page}</PaginationLink>
                        </PaginationItem>
                      ))}
                      {currentPage < totalPages && <PaginationItem>
                        <PaginationNext className="hover:cursor-pointer hover:text-white hover:bg-[#272727] select-none" onClick={() => {
                          setCurrentPage(prev => prev + 1)
                        }} />
                      </PaginationItem>}
                    </PaginationContent>
                  </Pagination>
            </div>
        </div>}
        
    </div>
  )
}
