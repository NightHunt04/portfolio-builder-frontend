import axios from "axios"
import Cookies from "js-cookie"
import type { Deployed } from "../types/Types"

interface Response {
    deployed: Deployed | null
    success: boolean
    message: string
}

export async function getDeployed(): Promise<Response> {
    try {
        const response = await axios.get('http://localhost:8000/api/deployed/user', {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            deployed: null,
            success: false,
            message: "Failed to fetch deployed"
        }
    }
}