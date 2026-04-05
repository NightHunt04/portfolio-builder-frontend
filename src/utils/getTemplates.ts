import axios from "axios"
import Cookies from "js-cookie"
import type { TemplateResponse } from '../types/Types'

export async function getTemplates({ page = 1, limit = 9 }: { page?: number, limit?: number }): Promise<TemplateResponse> {
    try {
        const response = await axios.get(`http://localhost:8000/api/template/?page=${page}&limit=${limit}`, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })

        return response.data
    } catch (error) {
        console.log(error)
        return {
            templates: [],
            message: 'Templates not found',
            success: false,
            pagination: {
                page,
                limit,
                totalTemplates: 0,
                totalPages: 0
            }
        }
    }
}