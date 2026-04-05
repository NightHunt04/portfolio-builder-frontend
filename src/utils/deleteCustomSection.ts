import axios from "axios"
import Cookies from "js-cookie"

export async function deleteCustomSection(customSectionId: string): Promise<{ message: string, success: boolean }> {
    try {
        const response = await axios.delete(`http://localhost:8000/api/customSection/delete/${customSectionId}`, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Failed to delete custom section',
            success: false,
        }
    }
}