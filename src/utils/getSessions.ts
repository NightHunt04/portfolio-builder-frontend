import axios from "axios"
import Cookies from "js-cookie"
import type { SessionResponse } from "../types/Types"

export async function getSessions(): Promise<SessionResponse> {
    try {
        const response = await axios.get('http://localhost:8000/api/session/', {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Sessions not found',
            success: false,
            sessions: []
        }
    }
}