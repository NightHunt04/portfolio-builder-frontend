import axios from "axios"
import Cookies from "js-cookie"

export async function deleteCertificate(certificateId: string): Promise<{ message: string, success: boolean }> {
    try {
        const response = await axios.delete(`http://localhost:8000/api/certification/delete/${certificateId}`, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Failed to delete certificate',
            success: false,
        }
    }
}