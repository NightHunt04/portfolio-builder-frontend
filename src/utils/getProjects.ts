import axios from "axios"
import Cookies from "js-cookie"
import type { GetProjectResponse } from "../types/Types"

export async function getProjects(): Promise<GetProjectResponse> {
    try {
        const response = await axios.get('http://localhost:8000/api/project/', {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            projects: [],
            success: false,
            message: "Failed to fetch projects"
        }
    }
}