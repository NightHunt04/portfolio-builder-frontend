import type { Template, Session, Codebase, Project, Certification, CustomSection, CurrentCodeBase, Message, UserDetails, Files, Deployed, DeploymentStatusDetail, DeployedLogs } from '@/types/Types'
import { createContext, useContext, useRef, useState, useMemo } from 'react'

interface UserAccount {
    id: string
    username?: string
    fullName: string
    imageUrl: string
    email: string
}

interface PortfolioContextType {
    userAccount: UserAccount | null
    setUserAccount: React.Dispatch<React.SetStateAction<UserAccount | null>>
    currentPage: CurrentPage
    setCurrentPage: React.Dispatch<React.SetStateAction<CurrentPage>>
    userDetails: UserDetails | null
    setUserDetails: React.Dispatch<React.SetStateAction<UserDetails | null>>
    templates: Template[]
    setTemplates: React.Dispatch<React.SetStateAction<Template[]>>
    sessions: Session[]
    setSessions: React.Dispatch<React.SetStateAction<Session[]>>
    isUserSynced: boolean
    setIsUserSynced: React.Dispatch<React.SetStateAction<boolean>>
    codebases: Codebase[]
    setCodebases: React.Dispatch<React.SetStateAction<Codebase[]>>
    userProfilePicture: File | null
    setUserProfilePicture: React.Dispatch<React.SetStateAction<File | null>>
    projects: Project[]
    setProjects: React.Dispatch<React.SetStateAction<Project[]>>
    certifications: Certification[]
    setCertifications: React.Dispatch<React.SetStateAction<Certification[]>>
    customSections: CustomSection[]
    setCustomSections: React.Dispatch<React.SetStateAction<CustomSection[]>>
    selectedTemplateId: string | null
    setSelectedTemplateId: React.Dispatch<React.SetStateAction<string | null>>
    selectedTemplateCode: string | null
    setSelectedTemplateCode: React.Dispatch<React.SetStateAction<string | null>>
    sessionLoader: boolean
    setSessionLoader: React.Dispatch<React.SetStateAction<boolean>>
    createCurrentState: 'default' | 'templates' | 'chat'
    setCreateCurrentState: React.Dispatch<React.SetStateAction<'default' | 'templates' | 'chat'>>
    currentCodeBase: CurrentCodeBase | null
    setCurrentCodeBase: React.Dispatch<React.SetStateAction<CurrentCodeBase | null>>
    chatHistory: Message[]
    setChatHistory: React.Dispatch<React.SetStateAction<Message[]>>
    aiResponseLoader: boolean
    setAiResponseLoader: React.Dispatch<React.SetStateAction<boolean>>
    currentSessionId: string | null
    setCurrentSessionId: React.Dispatch<React.SetStateAction<string | null>>
    fileRef: React.RefObject<any>
    isInitialLoad: React.RefObject<boolean>
    hasFetchedDetails: React.RefObject<boolean>
    currentFiles: Files[] | null
    setCurrentFiles: React.Dispatch<React.SetStateAction<Files[] | null>>
    currentEditorFiles: Files[] | null
    setCurrentEditorFiles: React.Dispatch<React.SetStateAction<Files[] | null>>
    deployed: Deployed | null
    setDeployed: React.Dispatch<React.SetStateAction<Deployed | null>>
    deploymentStatus: DeploymentStatusDetail | null
    setDeploymentStatus: React.Dispatch<React.SetStateAction<DeploymentStatusDetail | null>>
    deployLoader: boolean
    setDeployLoader: React.Dispatch<React.SetStateAction<boolean>>
    deployedLogs: DeployedLogs[] | null
    setDeployedLogs: React.Dispatch<React.SetStateAction<DeployedLogs[] | null>>
    isExplodingConfetti: boolean
    setIsExplodingConfetti: React.Dispatch<React.SetStateAction<boolean>>
    deployedAllAdmin: Deployed[] | null
    setDeployedAllAdmin: React.Dispatch<React.SetStateAction<Deployed[] | null>>
    allUsers: UserDetails[] | null
    setAllUsers: React.Dispatch<React.SetStateAction<UserDetails[] | null>>
}

type CurrentPage = 
    'createPortfolio' |
    'deployed' |
    'analytics' |
    'blogs' |
    'docs' |
    'details' |
    'templates' |
    'alldeployed' |
    'allusers' |
    'dashboard'

const PortfolioContext = createContext<PortfolioContextType | null>(null)

export const PortfolioProvider = ({ children }: { children: React.ReactNode }) => {
    const [userAccount, setUserAccount] = useState<UserAccount | null>(null)
    const [userDetails, setUserDetails] = useState<UserDetails | null>(null)
    const [currentPage, setCurrentPage] = useState<CurrentPage>('createPortfolio')
    const [templates, setTemplates] = useState<Template[]>([])
    const [createCurrentState, setCreateCurrentState] = useState<'default' | 'templates' | 'chat'>('default')
    const [sessions, setSessions] = useState<Session[]>([])
    const [isUserSynced, setIsUserSynced] = useState(false)
    const [codebases, setCodebases] = useState<Codebase[]>([])
    const [userProfilePicture, setUserProfilePicture] = useState<File | null>(null)
    const [projects, setProjects] = useState<Project[]>([])
    const [certifications, setCertifications] = useState<Certification[]>([])
    const [customSections, setCustomSections] = useState<CustomSection[]>([])
    const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null)
    const [selectedTemplateCode, setSelectedTemplateCode] = useState<string | null>(null)
    const [sessionLoader, setSessionLoader] = useState(false)
    const [currentCodeBase, setCurrentCodeBase] = useState<CurrentCodeBase | null>(null)
    const [chatHistory, setChatHistory] = useState<Message[]>([])
    const [aiResponseLoader, setAiResponseLoader] = useState(false)
    const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)
    const [currentFiles, setCurrentFiles] = useState<Files[] | null>(null)
    const [currentEditorFiles, setCurrentEditorFiles] = useState<Files[] | null>(null)
    const fileRef = useRef<any>(null)
    const isInitialLoad = useRef(true)
    const hasFetchedDetails = useRef(false)
    const [deployed, setDeployed] = useState<Deployed | null>(null)
    const [deploymentStatus, setDeploymentStatus] = useState<DeploymentStatusDetail | null>(null)
    const [deployLoader, setDeployLoader] = useState(false)
    const [deployedLogs, setDeployedLogs] = useState<DeployedLogs[] | null>(null)
    const [isExplodingConfetti, setIsExplodingConfetti] = useState(false)

    const [deployedAllAdmin, setDeployedAllAdmin] = useState<Deployed[] | null>(null)
    const [allUsers, setAllUsers] = useState<UserDetails[] | null>(null)

    // Memoize the context value to prevent unnecessary re-renders
    const contextValue = useMemo(() => ({
        userAccount, setUserAccount,
        currentPage, setCurrentPage,
        userDetails, setUserDetails,
        templates, setTemplates,
        sessions, setSessions,
        isUserSynced, setIsUserSynced,
        codebases, setCodebases,
        userProfilePicture, setUserProfilePicture,
        projects, setProjects,
        certifications, setCertifications,
        customSections, setCustomSections,
        selectedTemplateId, setSelectedTemplateId,
        selectedTemplateCode, setSelectedTemplateCode,
        sessionLoader, setSessionLoader,
        createCurrentState, setCreateCurrentState,
        currentCodeBase, setCurrentCodeBase,
        chatHistory, setChatHistory,
        aiResponseLoader, setAiResponseLoader,
        currentSessionId, setCurrentSessionId,
        currentFiles, setCurrentFiles,
        currentEditorFiles, setCurrentEditorFiles,
        fileRef, isInitialLoad, hasFetchedDetails,
        deployed, setDeployed,
        deploymentStatus, setDeploymentStatus,
        deployLoader, setDeployLoader,
        deployedLogs, setDeployedLogs,
        isExplodingConfetti, setIsExplodingConfetti,
        deployedAllAdmin, setDeployedAllAdmin,
        allUsers, setAllUsers
    }), [
        userAccount,
        currentPage,
        userDetails,
        templates,
        sessions,
        isUserSynced,
        codebases,
        userProfilePicture,
        projects,
        certifications,
        customSections,
        selectedTemplateId,
        selectedTemplateCode,
        sessionLoader,
        createCurrentState,
        currentCodeBase,
        chatHistory,
        aiResponseLoader,
        currentSessionId,
        currentFiles,
        setCurrentSessionId,
        setCurrentFiles,
        setCurrentEditorFiles,
        currentEditorFiles,
        fileRef,
        isInitialLoad,
        hasFetchedDetails,
        deployed,
        setDeployed,
        deploymentStatus,
        setDeploymentStatus,
        deployedLogs,
        setDeployedLogs,
        isExplodingConfetti,
        setIsExplodingConfetti,
        deployedAllAdmin,
        setDeployedAllAdmin,
        allUsers,
        setAllUsers
    ])

    return (
        <PortfolioContext.Provider value={contextValue}>
            {children}
        </PortfolioContext.Provider>
    )
}

export const usePortfolioContext = () => {
    const context = useContext(PortfolioContext)
    if (!context) {
        throw new Error('usePortfolioContext must be used within a PortfolioProvider')
    }
    return context
}











// import type { Template, Session, Codebase, Project, Certification, CustomSection, CurrentCodeBase, Message, UserDetails } from '@/types/Types'
// import { createContext, useContext, useRef, useState } from 'react'

// interface UserAccount {
//     id: string
//     username?: string
//     fullName: string
//     imageUrl: string
//     email: string
// }

// interface PortfolioContextType {
//     userAccount: UserAccount | null
//     setUserAccount: React.Dispatch<React.SetStateAction<UserAccount | null>>
//     currentPage: CurrentPage
//     setCurrentPage: React.Dispatch<React.SetStateAction<CurrentPage>>
//     userDetails: UserDetails | null
//     setUserDetails: React.Dispatch<React.SetStateAction<UserDetails | null>>
//     templates: Template[]
//     setTemplates: React.Dispatch<React.SetStateAction<Template[]>>
//     sessions: Session[]
//     setSessions: React.Dispatch<React.SetStateAction<Session[]>>
//     isUserSynced: boolean
//     setIsUserSynced: React.Dispatch<React.SetStateAction<boolean>>
//     codebases: Codebase[]
//     setCodebases: React.Dispatch<React.SetStateAction<Codebase[]>>
//     userProfilePicture: File | null
//     setUserProfilePicture: React.Dispatch<React.SetStateAction<File | null>>
//     projects: Project[]
//     setProjects: React.Dispatch<React.SetStateAction<Project[]>>
//     certifications: Certification[]
//     setCertifications: React.Dispatch<React.SetStateAction<Certification[]>>
//     customSections: CustomSection[]
//     setCustomSections: React.Dispatch<React.SetStateAction<CustomSection[]>>
//     selectedTemplateId: string | null
//     setSelectedTemplateId: React.Dispatch<React.SetStateAction<string | null>>
//     selectedTemplateCode: string | null
//     setSelectedTemplateCode: React.Dispatch<React.SetStateAction<string | null>>
//     sessionLoader: boolean
//     setSessionLoader: React.Dispatch<React.SetStateAction<boolean>>
//     createCurrentState: 'default' | 'templates' | 'chat'
//     setCreateCurrentState: React.Dispatch<React.SetStateAction<'default' | 'templates' | 'chat'>>
//     currentCodeBase: CurrentCodeBase | null
//     setCurrentCodeBase: React.Dispatch<React.SetStateAction<CurrentCodeBase | null>>
//     chatHistory: Message[]
//     setChatHistory: React.Dispatch<React.SetStateAction<Message[]>>
//     aiResponseLoader: boolean
//     setAiResponseLoader: React.Dispatch<React.SetStateAction<boolean>>
//     currentSessionId: string | null
//     setCurrentSessionId: React.Dispatch<React.SetStateAction<string | null>>
//     fileRef: React.RefObject<any>
//     isInitialLoad: React.RefObject<boolean>
//     hasFetchedDetails: React.RefObject<boolean>
//     currentFiles: Record<string, any> | null
//     setCurrentFiles: React.Dispatch<React.SetStateAction<Record<string, any> | null>>
// }

// type CurrentPage = 
//     'createPortfolio' |
//     'deployed' |
//     'analytics' |
//     'blogs' |
//     'docs' |
//     'details' |
//     'templates' |
//     'alldeployed' |
//     'allusers' |
//     'dashboard'

// const PortfolioContext = createContext<PortfolioContextType | null>(null)

// export const PortfolioProvider = ({ children }: { children: React.ReactNode }) => {
//     const [userAccount, setUserAccount] = useState<UserAccount | null>(null)
//     const [userDetails, setUserDetails] = useState<UserDetails | null>(null)
//     const [currentPage, setCurrentPage] = useState<CurrentPage>('createPortfolio')
//     const [templates, setTemplates] = useState<Template[]>([])
//     const [createCurrentState, setCreateCurrentState] = useState<'default' | 'templates' | 'chat'>('default')
//     const [sessions, setSessions] = useState<Session[]>([])
//     const [isUserSynced, setIsUserSynced] = useState(false)
//     const [codebases, setCodebases] = useState<Codebase[]>([])
//     const [userProfilePicture, setUserProfilePicture] = useState<File | null>(null)
//     const [projects, setProjects] = useState<Project[]>([])
//     const [certifications, setCertifications] = useState<Certification[]>([])
//     const [customSections, setCustomSections] = useState<CustomSection[]>([])
//     const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null)
//     const [selectedTemplateCode, setSelectedTemplateCode] = useState<string | null>(null)
//     const [sessionLoader, setSessionLoader] = useState(false)
//     const [currentCodeBase, setCurrentCodeBase] = useState<CurrentCodeBase | null>(null)
//     const [chatHistory, setChatHistory] = useState<Message[]>([])
//     const [aiResponseLoader, setAiResponseLoader] = useState(false)
//     const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)

//     const [currentFiles, setCurrentFiles] = useState<Record<string, any> | null>(null)

//     const fileRef = useRef<any>(null)
//     const isInitialLoad = useRef(true)
//     const hasFetchedDetails = useRef(false)

//     return (
//         <PortfolioContext.Provider value={{ 
//             userAccount, setUserAccount,
//             currentPage, setCurrentPage,
//             userDetails, setUserDetails,
//             templates, setTemplates,
//             sessions, setSessions,
//             isUserSynced, setIsUserSynced,
//             codebases, setCodebases,
//             userProfilePicture, setUserProfilePicture,
//             projects, setProjects,
//             certifications, setCertifications,
//             customSections, setCustomSections,
//             selectedTemplateId, setSelectedTemplateId,
//             selectedTemplateCode, setSelectedTemplateCode,
//             sessionLoader, setSessionLoader,
//             createCurrentState, setCreateCurrentState,
//             currentCodeBase, setCurrentCodeBase,
//             chatHistory, setChatHistory,
//             aiResponseLoader, setAiResponseLoader,
//             currentSessionId, setCurrentSessionId,
//             currentFiles, setCurrentFiles,
//             fileRef,
//             isInitialLoad,
//             hasFetchedDetails
//         }}>
//             {children}
//         </PortfolioContext.Provider>
//     )
// }

// export const usePortfolioContext = () => {
//     const context = useContext(PortfolioContext)
//     if (!context) {
//         throw new Error('usePortfolioContext must be used within a PortfolioProvider')
//     }
//     return context
// }

