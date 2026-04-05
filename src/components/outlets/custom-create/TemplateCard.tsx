import { Eye, MousePointerClick, Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"
import LazyIframe from "./LazyIframe" 
import { memo } from "react"
import { useUser } from "@clerk/clerk-react"

const TemplateCard = ({
  template,
  miniUrl,
  url,
  onSelect,
  onFillDetails,
  onDelete,
  canBeSelected = true,
  canBeDeleted = false
}: {
  template: any
  miniUrl: string
  url: string
  onSelect: () => void
  onFillDetails: () => void
  onDelete?: () => void
  canBeSelected?: boolean
  canBeDeleted?: boolean
}) => {
  const { user } = useUser()

  return (
    <div className="w-full rounded-md shadow-lg border border-neutral-300 dark:border-neutral-700 h-[570px] flex flex-col items-start justify-start">
      <LazyIframe src={miniUrl} className="rounded-md p-1 w-full h-full" />
      <div className="w-full flex flex-col border-t border-neutral-200 dark:border-neutral-700 items-start justify-start p-2">
        <p className="w-full font-semibold">{template.name}</p>
        {/* <p className="w-full font-medium text-neutral-500 dark:text-neutral-400 text-xs">
          Number of users using this template: {template.usageCount}
        </p> */}
        <div className="w-full flex items-center mt-2 font-semibold justify-center gap-1">
          <button
            onClick={() => window.open(url, "_blank")}
            className="flex items-center justify-center shadow-md text-center w-full px-3 py-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 bg-neutral-200 dark:bg-neutral-800 hover:cursor-pointer gap-1 my-2 text-xs"
          >
            <Eye className="w-4 h-4" /> Preview
          </button>
          {user?.publicMetadata.role === 'admin' && canBeDeleted && <Dialog>
            <DialogTrigger className="w-full">
              <button className="flex items-center justify-center shadow-md text-white text-center w-full px-3 py-2 rounded-md bg-red-500 hover:bg-red-500/80 hover:cursor-pointer gap-1 my-2 text-xs">
                <Trash className="w-4 h-4" /> Delete
              </button>
            </DialogTrigger>
            <DialogContent className="w-full">
              <DialogHeader>
                <DialogTitle>Delete template</DialogTitle>
                <DialogDescription className="w-full flex flex-col items-center justify-center gap-1">
                  <p className="text-neutral-500 dark:text-neutral-400">
                    Are you sure you want to delete this template?
                  </p>
                  <p className="mt-3 text-black font-medium dark:text-white">Selected template: {template.name}</p>
                  <LazyIframe src={miniUrl} className="w-[70%] rounded-md h-[380px]" />
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button onClick={onDelete} className="bg-red-500 hover:bg-red-500/80 text-white">
                    Delete
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>}
          {canBeSelected && <Dialog>
            <DialogTrigger className="w-full">
              <button className="flex items-center justify-center shadow-md text-white text-center w-full px-3 py-2 rounded-md bg-green-500 hover:bg-green-500/80 hover:cursor-pointer gap-1 my-2 text-xs">
                <MousePointerClick className="w-4 h-4" /> Select
              </button>
            </DialogTrigger>
            <DialogContent className="w-full">
              <DialogHeader>
                <DialogTitle>Make sure you have filled all the details</DialogTitle>
                <DialogDescription className="w-full flex flex-col items-center justify-center gap-1">
                  <p className="text-neutral-500 dark:text-neutral-400">
                    Make sure you have filled all the details in the form before selecting the template
                  </p>
                  <p className="mt-3 text-black font-medium dark:text-white">Selected template: {template.name}</p>
                  <LazyIframe src={miniUrl} className="w-[70%] rounded-md h-[380px]" />
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button onClick={onFillDetails} variant="outline">Fill Details</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button onClick={onSelect} className="bg-green-500 hover:bg-green-500/80 text-white">
                    Select & Continue
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>}
        </div>
      </div>
    </div>
  )
}

export default memo(TemplateCard)
