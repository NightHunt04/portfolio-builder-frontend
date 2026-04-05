import { usePortfolioContext } from "@/context/PortfolioContext"
import { AlertCircle, CircleCheckBig, CodeIcon, ExternalLink, Eye, Loader2, MoveLeft, Rocket, SendHorizonal, Sparkles } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
import { toast } from "sonner"
import GrapeEditor from "./Preview"
import { Skeleton } from "@/components/ui/skeleton"
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text"
import { sendChat } from "@/utils/sendChat"
import CodeEditor from "./CodeEditor"
import { updateCodebase } from "@/utils/updateCodebase"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { deploy } from "@/utils/delpoy"
import ConfettiExplosion from 'react-confetti-explosion'

export default function Chat() {
    const context = usePortfolioContext()
    const [chatPrompt, setChatPrompt] = useState('')
    const [isCode, setIsCode] = useState(true)
    const [isCodeChanged, setIsCodeChanged] = useState(false)
    const scrollRef = useRef<HTMLDivElement | null>(null)
    const [updateLoader, setUpdateLoader] = useState(false)

    const handleSendChat = async () => {
        if (!chatPrompt.trim()) {
            toast.error('Please enter a prompt')
            return
        }
        context?.setChatHistory(prev => [...prev, { role: 'user', content: chatPrompt }])
        context?.setAiResponseLoader(true)

        if (!context?.currentSessionId) {
            toast.error('Session not found')
            context?.setAiResponseLoader(false)
            return
        }

        const messages = [{
            role: 'user',
            content: chatPrompt
        }]

        const response = await sendChat(context?.currentSessionId, messages as { role: 'user' | 'model', content: string }[])

        if (!response.success) {
            toast.error(response.message)
            return
        }

        setChatPrompt('')
    }

    const handleUpdateCodebase = async (html: string, css: string, js: string) => {
        if (!context?.currentSessionId) {
            toast.error('Session not found')
            return
        }
        setUpdateLoader(true)
        const response = await updateCodebase(context?.currentSessionId, html, css, js)

        if (!response.success) {
            toast.error(response.message)
            return
        }

        toast.success('Codebase updated successfully')
        setUpdateLoader(false)
    }

    const handleDeploy = async () => {
        if (!context?.currentSessionId) {
            toast.error('Session not found')
            return
        }

        context?.setDeployLoader(true)
        const response = await deploy(context?.currentSessionId)

        if (!response.success) {
            toast.error(response.message)
            return
        }

        toast.success('Deployment has been started')
    }

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [context?.chatHistory])

    useEffect(() => {
        console.log('this', context?.deployed?.sessionId)
        console.log(context?.currentSessionId)
    }, [context?.currentSessionId])
    
    return (
        <div className="w-full h-full relative flex overflow-x-hidden items-start justify-start">
            <button onClick={() => context?.setCreateCurrentState('default')} className="px-3 py-2 absolute top-0 left-0 z-20 bg-neutral-900 text-neutral-100 hover:text-neutral-900 shadow-lg border-neutral-300 dark:border-neutral-800 rounded-br-md hover:bg-neutral-200 hover:cursor-pointer dark:hover:bg-neutral-800 dark:bg-neutral-300 dark:text-neutral-900 hover:dark:text-neutral-100 font-bold flex items-center gap-1 text-xs">
                <MoveLeft className="w-4 h-4" /> Go back
            </button>
            {/* chat */}
            <div className="w-[25vw] h-full flex-shrink-0 relative flex flex-col items-start justify-start gap-2">
                {/* chats */}
                <div className="w-full h-[90%] mt-12 scroll-smooth no-scroll overflow-y-auto flex px-3 pb-64 flex-col items-start justify-start gap-1">
                    {context?.chatHistory.map((chat, index) => (
                        <div key={index} className={`${(chat.role === 'model' || chat.role === 'assistant') && 'mb-5'} w-full flex items-start justify-start p-2 rounded-md gap-2 ${chat.role === 'user' ? 'bg-neutral-200 dark:bg-neutral-800' : ''}`}>
                            {chat.role === 'user' && <img src={context?.userAccount?.imageUrl} alt="user" className="w-4 h-4 object-cover mt-0.5 rounded-full" />}
                            <p className="font-medium text-sm">{chat.content}</p>
                        </div>
                    ))}
                    {context?.aiResponseLoader && 
                        <Skeleton className="w-full py-2 bg-neutral-200 dark:bg-neutral-900">
                            <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
                                <span className="flex items-center gap-1 font-medium text-sm">Working...</span>
                            </AnimatedShinyText>  
                        </Skeleton>
                    }
                    <div ref={scrollRef}></div>
                </div>

                {/* textarea */}
                <div className="w-full absolute bottom-0 pl-3 py-3 flex items-start justify-start gap-2">
                    <div className="rounded-md w-full flex p-1 flex-col items-start justify-start border pb-1 mt-4 dark:bg-neutral-900 bg-neutral-50 shadow-sm border-neutral-300 dark:border-neutral-700">
                        <textarea
                            disabled={context?.aiResponseLoader}
                            onKeyDown={e => {
                                if (e.key === 'Enter' && !e.shiftKey) { 
                                    e.preventDefault()
                                    handleSendChat()
                                }
                            }}
                            value={chatPrompt}
                            onChange={(e) => setChatPrompt(e.target.value)}
                            placeholder="Write your prompt here..."
                            rows={4}
                            className="outline-none p-3 w-full resize-none text-sm text-neutral-800 dark:text-neutral-200 placeholder-neutral-500 dark:placeholder-neutral-400"
                        />
                        <div className="flex items-start text-xs justify-between w-full">
                            <Tooltip>
                                <TooltipTrigger>
                                    <button
                                        disabled={context?.aiResponseLoader} 
                                        className="p-2 hover:cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full">
                                        <Sparkles className="w-4 h-4" />
                                    </button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="font-medium">Enhance Prompt</p>
                                </TooltipContent>
                            </Tooltip>
                            <button
                                disabled={context?.aiResponseLoader}
                                onClick={handleSendChat}
                                className="p-2 hover:cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full"><SendHorizonal className="w-4 h-4" /></button>
                        </div>
                    </div>
                </div>
            </div>

            {/* preview */}
            <div className="w-[60vw] h-full flex flex-col items-start justify-start gap-2">
                <div className="w-full px-3 pt-3 font-medium text-xs text-neutral-800 dark:text-neutral-400 flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1">
                        <button onClick={() => setIsCode(true)} className={`px-2 py-1 rounded-md border border-neutral-300 dark:border-neutral-800 hover:cursor-pointer hover:bg-neutral-200 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 ${isCode ? 'bg-neutral-800 text-neutral-100 dark:bg-neutral-100 dark:text-neutral-900' : ''} flex items-center gap-1`}><CodeIcon className="w-4 h-4" /> Code</button>
                        <button onClick={() => setIsCode(false)} className={`px-2 py-1 rounded-md border border-neutral-300 dark:border-neutral-800 hover:cursor-pointer hover:bg-neutral-200 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 ${isCode ? '' : 'bg-neutral-800 text-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'} flex items-center gap-1`}><Eye className="w-4 h-4" /> Preview</button>
                    </div>
                    <div className="flex items-center font-medium text-xs gap-1">
                        {isCodeChanged && <div className="flex items-center gap-1">
                            <button onClick={() => {
                                context?.setCurrentFiles(context?.currentEditorFiles || [])
                                const html = context?.currentEditorFiles?.find(file => file.extension === 'html')?.content
                                const css = context?.currentEditorFiles?.find(file => file.extension === 'css')?.content
                                const js = context?.currentEditorFiles?.find(file => file.extension === 'js')?.content
                                context?.setCurrentCodeBase({ html: html || '', css: css || '', js: js || '' })
                                handleUpdateCodebase(html || '', css || '', js || '')
                                setIsCodeChanged(false)
                            }} className="px-2 py-1 transition-all hover:cursor-pointer flex items-center gap-1 bg-green-500 text-white hover:bg-green-600 dark:hover:bg-neutral-800 rounded-md">{updateLoader ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save changes'}</button>
                            <button onClick={() => {
                                context?.setCurrentEditorFiles(context?.currentFiles || [])
                                setIsCodeChanged(false)
                            }} className="px-2 py-1 transition-all hover:cursor-pointer flex items-center gap-1 bg-red-500 text-white hover:bg-red-600 dark:hover:bg-neutral-800 rounded-md">Discard changes</button>
                        </div>}
                        {context?.deployed?.sessionId.toString() === context?.currentSessionId?.toString() && 
                            <div className="flex items-center gap-1 mr-2">
                                <p className="px-2 py-1 rounded-md bg-green-300/30 dark:bg-green-800/30 font-medium flex items-center gap-1 text-green-500"><CircleCheckBig className="w-4 h-4" /> Deployed {context?.isExplodingConfetti && <ConfettiExplosion duration={3500} particleCount={150}/> }</p>
                                <Tooltip>
                                    <TooltipTrigger>
                                        <a target="_blank" href={`https://${context?.deployed?.alias}`} className="px-2 py-1 hover:cursor-pointer flex items-center gap-1 bg-green-300/30 dark:bg-green-800/30 text-green-500 hover:bg-green-600/30 dark:hover:bg-neutral-800 rounded-md"><ExternalLink className="w-4 h-4" strokeWidth={3}/></a>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p className="font-medium">Open deployed site</p>
                                    </TooltipContent>
                                </Tooltip>
                            </div>}
                        {context?.deployLoader ? <p className="flex items-center gap-1 font-semibold bg-green-300/30 dark:bg-green-800/30 px-2 py-1 rounded-md text-green-500"><Loader2 className="w-4 h-4 animate-spin" /> Deployment in progress: {context?.deploymentStatus?.deploymentStatus ?? '-'}</p> : <Dialog>
                            <DialogTrigger className="px-2 py-1 hover:cursor-pointer flex items-center gap-1 bg-blue-500 text-white hover:bg-blue-600 dark:hover:bg-neutral-800 rounded-md">
                                <Rocket className="w-4 h-4" />
                                {context?.deployed && context?.deployed?.sessionId.toString() === context?.currentSessionId?.toString() ? 'Re-deploy' : 'Deploy'}
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>
                                        {context?.deployed && context?.deployed?.sessionId.toString() === context?.currentSessionId?.toString() ? 'Re-deploy' : 'Deploy'}
                                    </DialogTitle>
                                    <DialogDescription>
                                        <div className="flex flex-col items-start gap-1 text-xs">
                                            <p className="mb-2">Deploy your code to the web, which will be available on the internet</p>
                                            {!context?.deployed && <p className="font-medium p-2 rounded-md bg-blue-300/20 dark:bg-blue-800/20 text-blue-500 flex items-start gap-1"><AlertCircle className="w-4 h-4" /> There is no deployed site, if you deploy now, the site will be deployed</p>}
                                            {context?.deployed && context?.deployed?.sessionId.toString() !== context?.currentSessionId?.toString() && <p className="font-medium p-2 rounded-md bg-red-300/30 dark:bg-red-800/30 text-red-500 flex items-start gap-1"><AlertCircle className="w-4 h-4" /> There is already a deployed site, if you deploy again, the previous site will be replaced</p>}
                                            {context?.deployed && context?.deployed?.sessionId.toString() === context?.currentSessionId?.toString() && <p className="font-medium p-2 rounded-md bg-green-300/30 dark:bg-green-800/30 text-green-500 flex items-start gap-1"><AlertCircle className="w-4 h-4" /> This site is already deployed, if you deploy again, the site will be replaced with this current code</p>}
                                            <div className="flex items-center w-full justify-end gap-2 mt-5">
                                                <DialogClose>
                                                    <Button onClick={handleDeploy} className="px-2 py-1 hover:cursor-pointer flex items-center gap-1 bg-blue-500 text-white hover:bg-blue-600 dark:hover:bg-neutral-800 rounded-md">Deploy</Button>
                                                </DialogClose>
                                                <DialogClose>
                                                    <Button className="px-2 py-1 hover:cursor-pointer flex items-center gap-1 bg-red-500 text-white hover:bg-red-600 dark:hover:bg-neutral-800 rounded-md">Cancel</Button>
                                                </DialogClose>
                                            </div>
                                        </div>
                                    </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                        </Dialog>}
                    </div>
                </div>
                {/* {isCode && <Code setIsCodeUnchanged={setIsCodeUnchanged} />} */}
                {isCode && <CodeEditor setIsCodeChanged={setIsCodeChanged} />}
                {!isCode && <GrapeEditor html={context?.currentCodeBase?.html || ''} js={context?.currentCodeBase?.js || ''} css={context?.currentCodeBase?.css || ''} />}
            </div>
        </div>
    )
}
