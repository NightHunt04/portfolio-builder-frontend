import axios from "axios"
import Cookies from "js-cookie"

interface Response {
    message: string
    success: boolean
}

interface JsonData {
    name: string
    tags: string[]
    isActive: boolean
    code: {
        html: string
        css: string
        js: string
    }
}

export async function createTemplate(jsonData: any): Promise<Response> {
    try {
        const response = await axios.post('http://localhost:8000/api/template/create', jsonData, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Failed to create template',
            success: false,
        }
    }
}
