import axios from "axios"
import Cookies from "js-cookie"
import type { GetCustomSectionResponse } from "../types/Types"

export async function getCustomSections(): Promise<GetCustomSectionResponse> {
    try {
        const response = await axios.get('http://localhost:8000/api/customSection/', {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            customSections: [],
            success: false,
            message: "Failed to fetch certifications"
        }
    }
}