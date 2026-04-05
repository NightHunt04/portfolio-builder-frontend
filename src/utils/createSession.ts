import axios from "axios"
import Cookies from "js-cookie"
import type { CreateSessionResponse } from "../types/Types"

export async function createSession(templateId: string): Promise<CreateSessionResponse> {
    try {
        const response = await axios.post('http://localhost:8000/api/session/create', { templateId }, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: error as string,
            success: false,
            sessionId: ''
        }
    }
}
