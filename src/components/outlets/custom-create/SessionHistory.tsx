import { usePortfolioContext } from "@/context/PortfolioContext"
import { AlertTriangle, CircleX, LoaderCircle, Trash } from "lucide-react"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { deleteSession } from "@/utils/deleteSession"
import { toast } from "sonner"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { getChatMessages } from "@/utils/getChatMessages"

interface Props {
    setShowSessions: React.Dispatch<React.SetStateAction<boolean>>
    showSessions: boolean
}

export default function SessionHistory({ setShowSessions, showSessions }: Props) {
    const context = usePortfolioContext()
    const [sessionToBeDeleted, setSessionToBeDeleted] = useState<string | null>(null)
    const [openLoader, setOpenLoader] = useState(false)
    const [sessionToBeOpened, setSessionToBeOpened] = useState<string | null>(null)
    const scrollRef = useRef<HTMLDivElement | null>(null)

    const getBlobURL = (code: string, type: string) => {
        const blob = new Blob([code], { type })
        return URL.createObjectURL(blob)
    }

    function formatRelativeTime(isoDate: string): string {
        const now = new Date()
        const past = new Date(isoDate)
        const diff = now.getTime() - past.getTime()
    
        const seconds = Math.floor(diff / 1000)
        const minutes = Math.floor(diff / (1000 * 60))
        const hours = Math.floor(diff / (1000 * 60 * 60))
        const days = Math.floor(diff / (1000 * 60 * 60 * 24))
        const weeks = Math.floor(days / 7)
    
        if (seconds < 60) return 'just now'
        if (minutes < 60) return `${minutes} min${minutes !== 1 ? 's' : ''} ago`
        if (hours < 24) return `${hours}h ago`
        if (days < 7) return `${days} day${days !== 1 ? 's' : ''} ago`
        if (weeks < 4) return `${weeks} week${weeks !== 1 ? 's' : ''} ago`
    
        const day = past.getDate()
        const month = past.toLocaleString('default', { month: 'short' })
        const year = past.getFullYear()
    
        const getOrdinal = (n: number): string => {
            const s = ["th", "st", "nd", "rd"]
            const v = n % 100
            return n + (s[(v - 20) % 10] || s[v] || s[0])
        }
    
        return `${getOrdinal(day)} ${month} ${year}`
    }
    
    const handleDeleteSession = async (sessionId: string) => {
        setSessionToBeDeleted(sessionId)
        const response = await deleteSession(sessionId)
        if (!response.success) {
            toast.error(response.message)
            return
        } else {
            toast.success('Session deleted successfully')
            context?.setSessions(context?.sessions?.filter((session) => session._id !== sessionId))
        }
        setSessionToBeDeleted(null)
    }

    const handleSelectSession = useCallback(async (sessionId: string) => {
        setSessionToBeOpened(sessionId)
        setOpenLoader(true)
        
        const codebase = context?.codebases.find(codebase => codebase.sessionId === sessionId)
        if (!codebase) {
            toast.error('Session not found')
            setOpenLoader(false)
            return
        }
    
        try {
            const chatMessages = await getChatMessages(sessionId)
            if (!chatMessages.success) {
                toast.error('Failed to fetch chat history')
                setOpenLoader(false)
                return
            }
    
            const newCodeBase = {
                html: codebase.code?.html ?? '',
                css: codebase.code?.css ?? '',
                js: codebase.code?.js ?? ''
            }
    
            // const files = {
            //     '/index.html': {
            //         code: newCodeBase.html,
            //         active: true,
            //     },
            //     '/script.js': {
            //         code: newCodeBase.js,
            //         active: false,
            //     },
            //     '/style.css': {
            //         code: newCodeBase.css,
            //         active: false,
            //     },
            //     '/package.json': {
            //         code: JSON.stringify({
            //             name: "portfolio",
            //             version: "1.0.0",
            //             main: "/index.html",
            //             dependencies: {},
            //         }),
            //         active: false,
            //         hidden: true,
            //     }
            // }

            const files = [
                {
                    id: '1',
                    name: 'index.html',
                    type: 'file' as 'file' | 'folder',
                    extension: 'html',
                    content: newCodeBase.html,

                },
                {
                    id: '2',
                    name: 'script.js',
                    type: 'file' as 'file' | 'folder',
                    extension: 'js',
                    content: newCodeBase.js,
                },
                {
                    id: '3',
                    name: 'style.css',
                    type: 'file' as 'file' | 'folder',
                    extension: 'css',
                    content: newCodeBase.css,
                }
            ]
    
            const filteredChatMessages = chatMessages.chatHistory
                .slice(3)
                .map((msg) => ({
                    role: msg.message.role,
                    content: msg.message.role === 'model' || msg.message.role === 'assistant' 
                        ? JSON.parse(msg.message.content).answer 
                        : msg.message.content
                }))

            context?.setCurrentSessionId(sessionId)
            
            // Then set the code base and files
            context?.setCurrentCodeBase(newCodeBase)
            context?.setCurrentFiles(files)
            context?.setCurrentEditorFiles(files)
            
            // Update file ref for other components
            if (context?.fileRef.current) {
                context.fileRef.current = files
            }
            
            // Set other context values
            context?.setChatHistory(filteredChatMessages)
            context?.setCreateCurrentState('chat')
            
            // Close session selector and loader
            setShowSessions(false)
            setOpenLoader(false)
        } catch (error) {
            console.error('Error selecting session:', error)
            toast.error('An error occurred while loading the session')
            setOpenLoader(false)
        }
    }, [context, setShowSessions])

    const sessionIframeUrls = useMemo(() => {
        return context?.sessions.map((session) => {
            const codebase = context.codebases.find(cb => cb.sessionId === session._id)

            const html = codebase?.code?.html || ''
            const css = codebase?.code?.css || ''
            const js = codebase?.code?.js || ''

            const miniSource = `
                <html>
                    <head>
                        <style>
                            body {
                                zoom: 0.35; /* shrink to 25% */
                                transform-origin: 0 0;
                            }
                        </style>
                        <link rel="stylesheet" type="text/css" href="${getBlobURL(css, 'text/css')}"></link>
                        <script src="${getBlobURL(js, 'text/javascript')}"></script>
                    </head>
                    <body>
                        ${html}
                    </body>
                </html>
            `
            return getBlobURL(miniSource, 'text/html')
        })
    }, [context.sessions, context.codebases])

    useEffect(() => {
        scrollRef.current?.scrollIntoView({
            behavior: 'smooth'
        })
    }, [])

  return (
    <div className={`z-20 absolute transition-all overflow-y-hidden duration-200 ease-in-out top-0 right-0 ${showSessions ? 'w-[30%]' : 'w-0 opacity-0'} h-full bg-neutral-50 border-l border-neutral-300 shadow-sm dark:border-neutral-800 rounded-l-lg dark:bg-neutral-900`}>
        <div className="w-full h-full flex flex-col items-start p-3 justify-between">
            <div className="w-full h-full flex flex-col items-start mt-2 justify-start">
                <div className="w-full flex items-center justify-between">
                    <div className="flex flex-col items-start justify-start">
                    <p className="font-semibold text-md">Session History</p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">View your previous sessions</p>
                    </div>
                    <button onClick={() => setShowSessions(false)} className="p-2 rounded-full flex items-center gap-1 hover:cursor-pointer hover:opacity-80"><CircleX className="text-red-600 w-5 h-5" /></button>
                </div>
                <div className="w-full h-full flex overflow-y-auto pb-12 flex-col items-start mt-2 gap-2 p-1 border-neutral-200 dark:border-neutral-800 rounded-md justify-start">
                    {context?.sessions?.map((session, index) => {  
                        return (
                            <div key={index} className={`w-full gap-2 shadow-sm flex flex-col items-start p-3 border border-neutral-300 dark:border-neutral-700 rounded-md justify-start ${sessionToBeDeleted === session._id ? 'bg-red-600/10' : ''}`}>
                                <div className="flex flex-col items-start justify-start w-full">
                                    <div className="flex items-center w-full justify-between">
                                        <p className="text-xs text-green-600 p-2 rounded-md bg-green-600/10 dark:text-green-500">{session?._id}</p>
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <button className="hover:cursor-pointer hover:opacity-80"><Trash className="w-4 text-red-600 h-4" /></button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Are you sure you want to delete this session?</DialogTitle>
                                                    <DialogDescription>
                                                        This action cannot be undone. This will permanently delete your session and cannot be recovered.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <DialogFooter>
                                                    <DialogClose asChild>
                                                        <Button variant="outline" className="hover:cursor-pointer">Cancel</Button>
                                                    </DialogClose>
                                                    <DialogClose asChild>
                                                        <Button onClick={() => handleDeleteSession(session._id)} className="bg-red-500 hover:cursor-pointer hover:bg-red-600 text-white">Delete</Button>
                                                    </DialogClose>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                    {/* <p className="text-xs text-green-600 p-2 rounded-md bg-green-600/10 dark:text-green-500">{session?._id}</p> */}
                                </div>
                                <div className="flex items-center justify-center h-full w-full">
                                    {sessionIframeUrls[index] ? (
                                        <iframe src={sessionIframeUrls[index]} className="w-[60%] rounded-md h-[300px]" title="Session Codebase Preview" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                                    ) : (
                                        <p className="text-xs p-2 rounded-md bg-neutral-200/50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-800 text-neutral-600 mt-4 dark:text-neutral-400 flex items-center justify-center gap-1"><AlertTriangle className="w-3 h-3" /> No codebase created for this session</p>
                                    )}
                                </div>
                                <div className="flex items-end justify-between w-full">
                                    <button onClick={() => handleSelectSession(session._id)} className="text-xs hover:cursor-pointer hover:opacity-80 py-2 px-4 rounded-md bg-neutral-200/50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center">{openLoader && sessionToBeOpened === session._id ? <LoaderCircle className="w-3 h-3 animate-spin" /> : 'Open'}</button>
                                    <p className="text-[0.6rem] text-neutral-500 dark:text-neutral-500">{formatRelativeTime(session.createdAt)}</p>
                                </div>
                            </div>
                        )
                    })}
                    <div ref={scrollRef}></div>
                </div>
            </div>
        </div>
    </div>
  )
}
