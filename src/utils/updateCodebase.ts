import axios from "axios"
import Cookies from "js-cookie"

export async function updateCodebase(sessionId: string, html?: string, css?: string, js?: string): Promise<{ message: string, success: boolean }> {
    try {
        const response = await axios.post(`http://localhost:8000/api/codebase/update/${sessionId}`, {
            html,
            css,
            js
        }, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.error(error)
        return { message: 'Failed to update codebase', success: false }
    }
}