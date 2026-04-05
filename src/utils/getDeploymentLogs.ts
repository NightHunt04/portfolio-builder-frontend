import axios from "axios"
import Cookies from "js-cookie"
import type { DeployedLogs } from "../types/Types"

interface DeploymentLogsResponse {
    message: string
    success: boolean
    deploymentLogs: DeployedLogs[]
}

export async function getDeploymentLogs(sessionId: string): Promise<DeploymentLogsResponse> {
    try {
        const response = await axios.get(`http://localhost:8000/api/deploymentLog/${sessionId}`, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Deployment logs not found',
            success: false,
            deploymentLogs: []
        }
    }
}
