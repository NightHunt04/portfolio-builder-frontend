import axios from "axios"
import Cookies from "js-cookie"
import type { Deployed } from "../types/Types"

interface GetDeployedResponse {
    deployed: Deployed[]
    success: boolean
    message: string
}

export async function getAllDeployed(): Promise<GetDeployedResponse> {
    try {
        const response = await axios.get('http://localhost:8000/api/deployed/admin', {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            deployed: [],
            success: false,
            message: "Failed to fetch deployed"
        }
    }
}