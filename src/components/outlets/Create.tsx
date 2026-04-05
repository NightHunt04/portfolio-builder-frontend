import { useEffect } from "react"
import { getTemplates } from "@/utils/getTemplates"
import { usePortfolioContext } from "@/context/PortfolioContext"
import Templates from "./custom-create/Templates"
import Default from "./custom-create/Default"
import { useUser } from '@clerk/clerk-react'
import { getCodebases } from "@/utils/getCodebases"
import { toast } from "sonner"
import { getSessions } from "@/utils/getSessions"
import Chat from "./custom-create/Chat"

export default function Create() {
    const context = usePortfolioContext()
    const { isSignedIn } = useUser()

    useEffect(() => {
      if (!isSignedIn) return
      
      // function to fetch all the public templates
      // const fetchTemplates = async () => {
      //   const templates = await getTemplates()
      //   if (!templates.success) {
      //     toast.error('Failed to fetch templates')
      //     return
      //   }
      //   context?.setTemplates(templates.templates)
      // }

      // function to fetch all the public codebases
      const fetchCodebases = async () => {
        const codebase = await getCodebases()
        console.log(codebase)
        if (!codebase.success) {
          toast.error('Failed to fetch codebases')
          return
        }
        context?.setCodebases(codebase.codebases)
      }

      // function to fetch all the public sessions
      const fetchSessions = async () => {
        const sessions = await getSessions()
        if (!sessions.success) {
          toast.error('Failed to fetch sessions')
          return
        }
        context?.setSessions(sessions.sessions)
      }

      const fetchSessionsAndCodebases = async () => {
        try {
          await Promise.all([fetchCodebases(),  fetchSessions()])
        } catch (error) {
          console.error(error)
          toast.error('Failed to fetch templates, codebases and sessions')
        }
      }

      // if (context?.isUserSynced && context?.templates.length === 0) {
      //   fetchTemplates()
      // }

      fetchSessionsAndCodebases()
    }, [context?.isUserSynced])

    useEffect(() => {
      context?.setCurrentPage('createPortfolio')
    }, [])

  return (
    <div className="w-full h-full flex flex-col items-start justify-start">
        {context?.createCurrentState === 'default' && <Default />}
        {context?.createCurrentState === 'templates' && <Templates />}
        {context?.createCurrentState === 'chat' && <Chat />}
        {/* <Chat /> */}
    </div>
  )
}
