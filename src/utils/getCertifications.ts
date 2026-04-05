import axios from "axios"
import Cookies from "js-cookie"
import type { GetCertificationResponse } from "../types/Types"

export async function getCertifications(): Promise<GetCertificationResponse> {
    try {
        const response = await axios.get('http://localhost:8000/api/certification/', {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            certifications: [],
            success: false,
            message: "Failed to fetch certifications"
        }
    }
}