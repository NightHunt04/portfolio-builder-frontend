import axios from "axios"
import Cookies from "js-cookie"
import type { CodebaseResponse } from "../types/Types"

export async function getCodebases(): Promise<CodebaseResponse> {
    try {
        const response = await axios.get('http://localhost:8000/api/codebase/', {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Codebases not found',
            success: false,
            codebases: []
        }
    }
}
