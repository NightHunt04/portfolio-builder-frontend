import { LayoutPanelTop, AlertCircle, HistoryIcon, CircleQuestionMark, SendHorizonal, CircleX } from "lucide-react";
import { useEffect, useState } from "react"
import { usePortfolioContext } from "@/context/PortfolioContext"
import Balancer from "react-wrap-balancer"
import SessionHistory from "./SessionHistory"
import { getBlobURL } from "@/utils/getBlobUrl"
import { toast } from "sonner"
import { createSession } from "@/utils/createSession"
import { sendChat } from "@/utils/sendChat"

export default function Default() {
    const context = usePortfolioContext()
    const [showInfo, setShowInfo] = useState(false)
    const [showSessions, setShowSessions] = useState(false)
    const [prompt, setPrompt] = useState('')
    const [iframeBlobUrl, setIframeBlobUrl] = useState('')

    useEffect(() => {
        if (context?.selectedTemplateCode)
            setIframeBlobUrl(getBlobURL(context?.selectedTemplateCode, 'text/html'))
    }, [context?.selectedTemplateCode])

    const handleCreateSessionAndChat = async () => {
        if (!context?.selectedTemplateId && !context?.selectedTemplateCode) {
            toast.error('Please select a template')
            return
        }

        if (prompt) context?.setChatHistory([{ role: 'user', content: prompt }])

        const sessionResponse = await createSession(context?.selectedTemplateId!)
        if (!sessionResponse.success) {
            console.log(sessionResponse)
            // @ts-ignore
            toast.error(sessionResponse.message.response.data.message)
            return
        }
        context?.setCurrentSessionId(sessionResponse.sessionId)

        const template = context?.templates.find(template => template._id === context?.selectedTemplateId)
        if (!template) {
            toast.error('Template not found')
            return
        }

        const files = [
            {
                id: '1',
                name: 'index.html',
                type: 'file' as 'file' | 'folder',
                extension: 'html',
                content: template?.code.html,

            },
            {
                id: '2',
                name: 'script.js',
                type: 'file' as 'file' | 'folder',
                extension: 'js',
                content: template?.code.js,
            },
            {
                id: '3',
                name: 'style.css',
                type: 'file' as 'file' | 'folder',
                extension: 'css',
                content: template?.code.css,
            }
        ]

        context?.setCurrentCodeBase({ html: template?.code.html, js: template?.code.js, css: template?.code.css })
        context?.setCurrentFiles(files)
        context?.setCurrentEditorFiles(files)

        const templateCode = context?.templates.find(template => template._id === context?.selectedTemplateId)?.code
        const userPortfolioDetails = context?.userDetails?.portfolioDetails
        const projects = context?.projects.map((project, ind) => `${ind + 1}. Title: ${project.title}\nDescription: ${project.description}\nLink: ${project.url}\n\n`).join('')
        const certificates = context?.certifications.map((certificate, ind) => `${ind + 1}. About certificate: ${certificate.description}\nCertificate pdf link: ${certificate.certificateSecureUrl}\n\n`).join('')
        const custom = context?.customSections.map((section, ind) => `${ind + 1}. Title: ${section.title}\nDescription: ${section.description}\nMedia/Photo: ${section.mediaSecureUrl}\n\n`).join('')

        const messages = [{
            role: 'user',
            content: `Selected Template: \n${JSON.stringify(templateCode)}`
        }, {
            role: 'user',
            content: `User Portfolio Details: \n${JSON.stringify(userPortfolioDetails)}\nUser Projects: \n${projects}\nUser Certifications: \n${certificates}\nUser Custom Sections: \n${custom}`
        }, {
            role: 'user',
            content: 'Based on the given details, generate a portfolio site (must be responsive and mobile friendly too)'
        }, ...(prompt ? [{
            role: 'user',
            content: `Additional prompt by user: ${prompt}`
        }] : [])]

        context?.setAiResponseLoader(true)

        const chatResponse = await sendChat(sessionResponse.sessionId, messages as { role: 'user' | 'model', content: string }[]) 
        if (!chatResponse.success) {
            toast.error('Failed to send chat')
            return
        }
        context?.setChatHistory([])
        context?.setCreateCurrentState('chat')
        setPrompt('')
    }

  return (
    <div className="w-full h-full relative flex flex-col overflow-x-hidden items-center justify-start">
        <SessionHistory setShowSessions={setShowSessions} showSessions={showSessions} />
        <div className="w-full flex z-10 items-start p-2 justify-between">
            <button onClick={() => setShowInfo(prev => !prev)} className="p-2 rounded-full flex items-center gap-1 hover:cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100"><CircleQuestionMark className="text-neutral-600 dark:text-neutral-400 w-5 h-5" /></button>
            {showInfo && <div className="p-2 absolute max-w-md  left-3 bg-neutral-50 dark:bg-neutral-900 top-12 z-20 backdrop-blur-sm rounded-md border shadow-sm text-xs text-neutral-600 dark:text-neutral-400 border-neutral-300 dark:border-neutral-700 flex flex-col items-start justify-start gap-1">
                <div className="flex items-start justify-start gap-1">
                    <AlertCircle className="w-5 h-5" />
                    <p>Your filled details will be used to generate a portfolio site, you can add any details you want to be included in the portfolio site in prompt as well</p>
                </div>
                <button onClick={() => setShowInfo(false)} className="p-2 self-end rounded-full flex items-center gap-1 hover:cursor-pointer hover:underline text-red-500 text-xs">Close</button>
            </div>}
            <button onClick={() => setShowSessions(prev => !prev)} className="p-2 rounded-md border shadow-sm text-xs text-neutral-600 dark:text-neutral-400 border-neutral-300 dark:border-neutral-700 flex items-center gap-1 hover:cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100"><HistoryIcon className="w-4 h-4" />History</button>
        </div>
        <div className={`w-full ${context?.selectedTemplateId ? '' : '-mt-16'} h-full flex flex-col items-center justify-center gap-1`}>
            <p className="font-bold text-4xl flex items-center justify-center gap-2">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 200 200"
                        width="32"
                        height="32"
                        className="coolshapes star-10">
                        <g clipPath="url(#cs_clip_1_star_10)">
                            <mask
                                id="cs_mask_1_star_10"
                                style={{ maskType: 'alpha' }}
                                width="200"
                                height="200"
                                x="0"
                                y="0"
                                maskUnits="userSpaceOnUse"
                            >
                            <path
                                fill="#fff"
                                d="M91.317 6.8l.028-.098c2.483-8.71 14.826-8.71 17.31 0l.027.098.083.293a122 122 0 0084.142 84.142l.293.082.098.028c8.709 2.484 8.709 14.826 0 17.31a5.593 5.593 0 01-.098.028l-.293.082c-40.751 11.541-72.602 43.391-84.142 84.142l-.083.293-.027.098c-2.484 8.709-14.827 8.709-17.31 0a21.647 21.647 0 01-.028-.098l-.082-.293a122.002 122.002 0 00-84.143-84.142l-.292-.082-.098-.028c-8.71-2.484-8.71-14.826 0-17.31l.098-.028.292-.082A122 122 0 0091.235 7.093l.082-.293z"
                            />
                            </mask>
                            <g mask="url(#cs_mask_1_star_10)">
                                <path fill="#fff" d="M200 0H0v200h200V0z" />
                                <path fill="url(#paint0_radial_748_4283)" d="M200 0H0v200h200V0z" />
                                <path fill="url(#paint1_radial_748_4283)" d="M200 0H0v200h200V0z" />
                            </g>
                        </g>
                        <defs>
                            <radialGradient
                                id="paint0_radial_748_4283"
                                cx="0"
                                cy="0"
                                r="1"
                                gradientTransform="rotate(116.694 71.023 87.946) scale(199.234)"
                                gradientUnits="userSpaceOnUse"
                            >
                            <stop stopColor="#FFF500" />
                            <stop offset="1" stopColor="#FF00D6" stopOpacity="0" />
                            </radialGradient>
                            <radialGradient
                                id="paint1_radial_748_4283"
                                cx="0"
                                cy="0"
                                r="1"
                                gradientTransform="rotate(-20.037 348.972 -25.908) scale(135.715)"
                                gradientUnits="userSpaceOnUse"
                            >
                            <stop stopColor="#FF00D6" />
                            <stop offset="0.461" stopColor="#FF7171" stopOpacity="0.84" />
                            <stop offset="1" stopColor="#FFF500" stopOpacity="0" />
                            </radialGradient>
                            <clipPath id="cs_clip_1_star_10">
                                <path fill="#fff" d="M0 0H200V200H0z" />
                            </clipPath>
                        </defs>
                        <g style={{ mixBlendMode: 'overlay' }} mask="url(#cs_mask_1_star_10)">
                            <path
                                fill="gray"
                                stroke="transparent"
                                d="M200 0H0v200h200V0z"
                                filter="url(#cs_noise_1_star_10)"
                            />
                        </g>
                        <defs>
                            <filter
                                id="cs_noise_1_star_10"
                                width="100%"
                                height="100%"
                                x="0%"
                                y="0%"
                                filterUnits="objectBoundingBox"
                            >
                                <feTurbulence baseFrequency="0.6" numOctaves="5" result="out1" seed="4" />
                                <feComposite in="out1" in2="SourceGraphic" operator="in" result="out2" />
                                <feBlend in="SourceGraphic" in2="out2" mode="overlay" result="out3" />
                            </filter>
                        </defs>
                    </svg>
                    Create Portfolio Site
                </p>
                <p className="text-sm max-w-xl text-center text-neutral-600 dark:text-neutral-400"><Balancer>Create a portfolio site using AI, select the template first in which you want to create the portfolio site</Balancer></p>
                <div className="rounded-md w-[35%] flex p-1 flex-col items-start justify-start border pb-1 mt-4 dark:bg-neutral-900 bg-neutral-50 shadow-sm border-neutral-300 dark:border-neutral-700">
                    <textarea
                        onKeyDown={e => {
                            if (e.key === 'Enter' && !e.shiftKey) { 
                                e.preventDefault()
                                handleCreateSessionAndChat()
                            }
                        }}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Write your prompt here..."
                        rows={5}
                        className="outline-none p-3 w-full resize-none text-sm text-neutral-800 dark:text-neutral-200 placeholder-neutral-500 dark:placeholder-neutral-400"
                    />
                    <div className="flex items-start text-xs justify-between w-full">
                        <button onClick={() => context?.setCreateCurrentState('templates')} className="p-2 hover:cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full flex items-center font-medium justify-center gap-1"><LayoutPanelTop className="w-4 h-4" /> Select Template</button>
                        <button onClick={handleCreateSessionAndChat} className="p-2 hover:cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full"><SendHorizonal className="w-4 h-4" /></button>
                    </div>
                </div>
                {context?.selectedTemplateId && 
                    <div className="w-[35%] relative p-3 rounded-md border border-neutral-200 bg-transparent shadow-sm dark:border-neutral-800 flex items-start justify-center">
                        <button onClick={() => {
                            context?.setSelectedTemplateCode(null)
                            context?.setSelectedTemplateId(null)
                        }} className="absolute top-2 right-2 p-2 hover:cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full"><CircleX className="w-4 h-4 text-red-500 hover:text-red-600" /></button>
                        <div className="w-full flex flex-col items-start mt-5 justify-start">
                            <p className="font-medium">Select template</p>
                            <p className="text-xs text-neutral-600 dark:text-neutral-300">Your details will be populated in the selected template</p>
                            <p className="mt-5 text-sm font-medium">Name</p>
                            <p className="text-xs text-neutral-600 dark:text-neutral-300">{context?.templates.map(template => template._id === context?.selectedTemplateId ? template.name : '')}</p>
                        </div>
                        <div className="w-full flex items-center mt-5 justify-center gap-2">
                            <div className="w-full ">
                                {iframeBlobUrl && <iframe src={iframeBlobUrl} className="rounded-md p-1 w-full h-full"></iframe>}
                            </div>
                        </div>
                </div>}
        </div>
    </div>
  )
}
