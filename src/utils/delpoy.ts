import axios from "axios"
import Cookie from 'js-cookie'

export async function deploy(sessionId: string): Promise<{ success: boolean, message: string }> {
    try {
        const response = await axios.post('http://localhost:8000/api/deploy', {
            sessionId
        }, {
            headers: {
                'Authorization': `Bearer ${Cookie.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Failed to deploy',
            success: false
        }
    }
}