import axios from "axios"
import Cookies from "js-cookie"

export async function sendChat(sessionId: string, messages: { role: 'user' | 'model', content: string }[]): Promise<{ message: string, success: boolean }> {
    try {
        const content = messages.map(message => ({
            role: message.role,
            parts: [{
                text: message.content
            }]
        }))

        const response = await axios.post('http://localhost:8000/api/chat', {
            sessionId,
            content
        }, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.error(error)
        return { message: 'Failed to send chat', success: false }
    }
}