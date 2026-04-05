import axios from "axios"
import Cookies from "js-cookie"
import type { CreateProjectResponse } from "../types/Types"

export async function createProject(projectData: { title: string, description: string, url: string }): Promise<CreateProjectResponse> {
    try {
        const response = await axios.post('http://localhost:8000/api/project/create', projectData, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Failed to create project',
            success: false,
            project: null
        }
    }
}
