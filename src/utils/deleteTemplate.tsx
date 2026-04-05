import axios from "axios"
import Cookies from "js-cookie"

export async function deleteTemplate(templateId: string): Promise<{ message: string, success: boolean }> {
    try {
        const response = await axios.delete(`http://localhost:8000/api/template/delete/${templateId}`, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Failed to delete template',
            success: false,
        }
    }
}