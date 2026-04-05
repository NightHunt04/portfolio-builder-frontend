import { Outlet, useNavigate } from "react-router-dom"
import Sidebar from "../sidebar/Sidebar"
import Blob from "../blob/Blob"
import { useEffect } from "react"
import { syncUser } from "@/utils/syncUser"
import { usePortfolioContext } from "@/context/PortfolioContext"
import { getUser } from "@/utils/getUser"
import { useClerk } from "@clerk/clerk-react"
import { toast } from "sonner"
import Pusher from 'pusher-js'
import { getCertifications } from "@/utils/getCertifications"
import { getProjects } from "@/utils/getProjects"
import { getCustomSections } from "@/utils/getCustomSection"
import { getSingleCodebase } from "@/utils/getSingleCodebase"
import { getDeployed } from "@/utils/getDeployed"

export default function Home() {
  const navigate = useNavigate()
  const context = usePortfolioContext()
  const { isSignedIn } = useClerk()

  useEffect(() => {
    const fetchProjects = async () => {
        const response = await getProjects()
        if (!response.success) toast.error(response.message)
        else context?.setProjects(response.projects)
    }

    const fetchCertifications = async () => {
        const response = await getCertifications()
        if (!response.success) toast.error(response.message)
        else context?.setCertifications(response.certifications)
    }

    const fetchCustomSections = async () => {
        const response = await getCustomSections()
        if (!response.success) toast.error(response.message)
        else context?.setCustomSections(response.customSections)
    }

    const fetchUser = async () => {
      const userDetails = await getUser()
      if (!userDetails.success) toast.error('Failed to fetch user details') 
      else context?.setUserDetails(userDetails.user!)
    }

    const fetchDeployed = async () => {
      const deployed = await getDeployed()
      if (!deployed.success) toast.error('Failed to fetch deployed')
      else context?.setDeployed(deployed.deployed)
      console.log('dployed', deployed.deployed)
    }

    const syncUserFunc = async () => {
      const syncUserResponse = await syncUser()
      if (!syncUserResponse.success) {
        navigate(`/`)
        toast.error('Failed to sync user')
      } else {
        await Promise.all([
          fetchUser(), 
          fetchProjects(), 
          fetchCertifications(), 
          fetchCustomSections(),
          fetchDeployed()
        ])
        context?.setIsUserSynced(true)
      }
    }

    if (isSignedIn)
      syncUserFunc()
  }, [isSignedIn])

  const fetchFromCodebase = async (sessionId: string): Promise<boolean> => {
    const codebase = await getSingleCodebase(sessionId)
    if (!codebase.success) {
      toast.error('Failed to fetch codebase')
      return false
    }
    else context?.setCurrentCodeBase({
      html: codebase?.codebase?.code?.html!,
      css: codebase?.codebase?.code?.css!,
      js: codebase?.codebase?.code?.js!
    })
    return true
  }

  const fetchDeployed = async () => {
    const deployed = await getDeployed()
    if (!deployed.success) toast.error('Failed to fetch deployed')
    else context?.setDeployed(deployed.deployed)
    console.log(deployed.deployed)
  }

  // pusher
  useEffect(() => {
    const pusher = new Pusher(import.meta.env.VITE_PUSHER_APP_KEY!, {
      cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER!,
      forceTLS: true,
    })

    if (!context?.userDetails?._id) return

    const channel = pusher.subscribe(context?.userDetails?._id.toString())

    // for chat response
    channel.bind('llm-response', async (data: any) => {
      if (data.codeUpdate) {
        const codebaseSuccess = await fetchFromCodebase(data.sessionId)
        if (!codebaseSuccess) {
          toast.error('Failed to fetch codebase')
          return
        }
      }

      // if (context?.chatHistory[context?.chatHistory.length - 1].role !== 'model')
      context?.setChatHistory((prev) => [...prev, { role: 'assistant', content: data.answer }])
      context?.setAiResponseLoader(false)
    })

    channel.bind('deployment-status', async (data: any) => {
      context?.setDeploymentStatus(data)
    })

    channel.bind('deployment-alias', async (_data: any) => {
      context?.setDeployLoader(false)
      await fetchDeployed()
      context?.setIsExplodingConfetti(true)

      const timeout = setTimeout(() => {
        context?.setIsExplodingConfetti(false)
      }, 4000)

      return () => clearTimeout(timeout)
    })

  }, [context?.userDetails?._id])

  return (
    <div className='w-full h-[91.7vh] flex items-start z-0 relative justify-start'>
        <Blob className="absolute -top-80 right-64 z-[-1]" gradient="from-amber-600 to-purple-600 dark:from-amber-500 dark:to-purple-500" speed={1} size="w-96 h-72"/>
        <Sidebar />
        <Outlet />
    </div>
  )
}
