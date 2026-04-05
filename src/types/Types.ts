export interface PortfolioDetails {
    portfolioName: {
        firstName: string,
        lastName: string
    },
    portfolioEmail: string
    skills: string[]
    bio: string
    location?: string
    githubLink?: string
    photoUrl?: string
    linkedinLink?: string
    phoneNumber?: string
}

export interface UserDetails {
    name: {
        firstName: string,
        lastName: string
    },
    portfolioDetails: PortfolioDetails,
    codebases: [],
    deployed: [],
    role: string,
    _id: string,
    clerkUserId: string,
    username: string,
    email: string,
    avatarUrl: string,
    projects: [],
    experiences: [],
    educations: [],
    blogs: [],
    createdAt: string,
    updatedAt: string,
    __v: number,
    certifications: string[],
    customSections: string[],
    sessions: string[]
}

export interface UserResponse {
    message: string,
    success: boolean,
    user?: UserDetails
}

export interface UserSyncResponse {
    message: string
    success: boolean
}

export interface Template {
    _id: string
    name: string
    code: {
        html: string
        css: string
        js: string
    }
    isActive: boolean
    tags: string[]
    usageCount: number
    __v: number
    createdAt?: string
    updatedAt?: string
}

export interface TemplateResponse {
    success: boolean
    message: string
    templates: Template[]
    pagination: {
        page: number
        limit: number
        totalTemplates: number
        totalPages: number
    }
}

export interface Session {
    _id: string
    userId: string
    createdAt: string
    updatedAt: string
    __v: number
}

export interface SessionResponse {
    message: string
    success: boolean
    sessions: Session[]
}

export interface CreateSessionResponse {
    message: string
    success: boolean
    sessionId: string
}

export interface Codebase { 
    _id: string
    userId: string
    templateId: string
    sessionId: string
    code?: {
        html: string
        css: string
        js: string
    }
    __v: number
    createdAt?: string
    updatedAt?: string
}

export interface CodebaseResponse {
    message: string
    success: boolean
    codebases: Codebase[]
}

export interface Project {
    _id: string
    title: string
    description: string
    url: string
}

export interface GetProjectResponse {
    success: boolean
    projects: Project[]
    message: string
}

export interface CreateProjectResponse {
    success: boolean
    project: Project | null
    message: string
}

export interface Certification {
    _id: string
    description: string
    certificateSecureUrl: string
}

export interface GetCertificationResponse {
    success: boolean
    certifications: Certification[]
    message: string
}

export interface CustomSection {
    title: string
    description: string
    mediaSecureUrl?: string
    _id: string
}

export interface GetCustomSectionResponse {
    success: boolean
    customSections: CustomSection[]
    message: string
}

export interface Message {
    role: 'user' | 'model' | 'assistant'
    content: string
}

export interface GetMessagesResponse {
    success: boolean
    chatHistory: Message[]
    message: string
}

export interface CurrentCodeBase {
    html: string
    css: string
    js: string
}

export interface GetChatMessageResponse {
    success: boolean
    chatHistory: {
        message: Message
        _id: string
        createdAt: string
    }[]
    message: string
}

export interface CodeBase {
    _id: string
    sessionId: string
    templateId: string
    code: {
        html: string
        css: string
        js: string
    }
}

export interface Files {
    id: string
    name: string
    type: 'file' | 'folder'
    extension?: string
    content?: string
    children?: Files[]
}

export interface Deployed {
    _id: string
    sessionId: string
    projectName: string
    deployedUrl: string
    alias: string
    deploymentId: string
    createdAt: string
}

export interface DeploymentStatusDetail {
    deploymentId: string,
    deploymentStatus: string,
    deploymentURL: string
}

export interface DeployedLogs {
    created: number
    date: number
    deploymentId: string
    id: string
    info: {
        type: string
        name: string
        entrypoint: string
    }
    serial: string
    text: string
    type: string
}