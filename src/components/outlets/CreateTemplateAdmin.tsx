import { LayoutGrid, Plus } from "lucide-react"
import { usePortfolioContext } from "@/context/PortfolioContext"
import { useEffect } from "react"
import { useUser } from "@clerk/clerk-react"
import { JsonEditor } from "../editor/JsonEditor"
import { useState } from "react"
import TemplateCard from "./custom-create/TemplateCard"
import { getBlobURL } from "@/utils/getBlobUrl"
import { Button } from "../ui/button"
import { getTemplates } from "@/utils/getTemplates"
import { toast } from "sonner"
import { Skeleton } from "../ui/skeleton"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "../ui/pagination"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"
import { createTemplate } from "@/utils/createTemplate"
import { deleteTemplate } from "@/utils/deleteTemplate"

export default function CreateTemplateAdmin() {
    const context = usePortfolioContext()
    const { user } = useUser()
    const jsonExample = 
    `
    {
        "name": "<template name>",
        "tags": ["", ""],
        "isActive": true,
        "code": {
            "html": "<html code here>",
            "css": "<css code here>",
            "js": "<js code here>"
        }
    }
    `
    const [json, setJson] = useState(jsonExample)
    const [loader, setLoader] = useState(false)
    const [totalPages, setTotalPages] = useState(0)
    const [currentPage, setCurrentPage] = useState(1)
    const [toBeDeletedId, setToBeDeletedId] = useState('')

    const fetchTemplates = async ({ page = 1, limit = 6 }: { page?: number, limit?: number }) => {
        setLoader(true)
        const templates = await getTemplates({ page, limit })
        if (!templates.success) {
          toast.error('Failed to fetch templates')
          return
        }
        context?.setTemplates(templates.templates)
        setTotalPages(templates.pagination.totalPages)
        setLoader(false)
    }

    const handlePublishTemplate = async () => {
        if (!json) {
            toast.error('Please fill out the json')
            setJson(jsonExample)
            return
        }
        toast.message('Publishing template...')
        const template = await createTemplate(json)
        if (!template.success) {
            toast.error('Failed to create template')
            return
        }
        setJson(jsonExample)
        toast.success('Template published successfully')
        fetchTemplates({ page: currentPage, limit: 6 })
    }

    const handleDeleteTemplate = async (id: string) => {
        setToBeDeletedId(id)
        const template = await deleteTemplate(id)
        if (!template.success) {
            toast.error('Failed to delete template')
            return
        }
        setToBeDeletedId('')
        toast.success('Template deleted successfully')
        fetchTemplates({ page: currentPage, limit: 6 })
    }

    useEffect(() => context?.setCurrentPage('templates'), [])

    useEffect(() => {
        fetchTemplates({ page: currentPage, limit: 6 })
    }, [currentPage])
  return (
    <div className="w-full h-full flex flex-col items-start justify-start">
        {user?.publicMetadata.role === 'admin' && <div className="w-full h-full flex flex-col items-start justify-start">
            <div className="w-full flex items-start p-3 justify-between border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-start justify-between w-full">
                    <div className="flex flex-col items-start justify-start">
                        <p className="font-bold text-lg flex items-center justify-center gap-1">
                        <LayoutGrid className="w-5 h-5" strokeWidth={2} />
                            Templates
                        </p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                            Create or delete a template
                        </p>
                    </div>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="bg-green-500 shadow-md text-white text-sm cursor-pointer hover:bg-green-600"><Plus strokeWidth={3} className="w-5 h-5" /> Create Template</Button>
                    </DialogTrigger>
                    <DialogContent className="!max-w-[55vw]">
                        <DialogHeader>
                            <DialogTitle>Create New Template</DialogTitle>
                            <DialogDescription>
                                <div className="w-full relative flex flex-col items-start justify-start gap-2">
                                    <p className="text-xs text-neutral-500 dark:text-neutral-400">Create a new template by filling out the json</p>
                                    <JsonEditor initialJson={json} onChange={setJson} />
                                </div>
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter className="flex flex-wrap gap-2 justify-end">
                            <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                            </DialogClose>
                            <DialogClose asChild>
                                <Button onClick={handlePublishTemplate} className="bg-green-500 shadow-md text-white cursor-pointer hover:bg-green-600">Publish</Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
            <div className="w-full h-full overflow-y-auto overflow-x-hidden flex items-start justify-start p-3 flex-col gap-1">
                <div className="grid grid-cols-2 w-full md:grid-cols-3 items-start justify-start gap-3">
                    {loader && Array.from({ length: 6 }).map((_, index) => (
                        <Skeleton key={index} className="w-full h-[570px]" />
                    ))}

                    {!loader && context?.templates && context?.templates.map((template, index) => {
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
                            <div key={index} className={toBeDeletedId === template._id ? 'opacity-60 bg-red-800/20' : 'flex gap-2 flex-col w-full items-center justify-center'}>
                                <TemplateCard 
                                    template={template}
                                    miniUrl={miniUrl}
                                    url={url}
                                    onDelete={() => handleDeleteTemplate(template._id)}
                                    onSelect={() => {}}
                                    onFillDetails={() => {}}
                                    canBeSelected={false}
                                    canBeDeleted={true}
                                />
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
            </div>
            
            {/* <div className="w-[60%] flex items-start justify-start p-3 flex-col gap-1">
                <p className="text-sm text-neutral-800 dark:text-neutral-100">Paste the json below and publish</p>
                <JsonEditor initialJson="{}" onChange={(json: any) => setJson(json)} />
            </div> */}
        </div>}
    </div>
  )
}
