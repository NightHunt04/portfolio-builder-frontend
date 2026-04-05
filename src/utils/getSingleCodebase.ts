import axios from "axios"
import Cookies from "js-cookie"
import type { CodeBase } from "../types/Types"

interface Response {
    success: boolean
    codebase: CodeBase | null
    message: string
}

export async function getSingleCodebase(sessionId: string): Promise<Response> {
    try {
        const response = await axios.get(`http://localhost:8000/api/codebase/${sessionId}`, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Codebase not found',
            success: false,
            codebase: null
        }
    }
}
