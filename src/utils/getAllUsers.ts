import axios from "axios"
import Cookie from 'js-cookie'
import type { UserDetails } from '../types/Types'

interface Response {
    success: boolean
    message: string
    users: UserDetails[]
}

export async function getAllUsers(): Promise<Response> {
    try {
        const response = await axios.get('http://localhost:8000/api/user/get-all-users', {
            headers: {
                'Authorization': `Bearer ${Cookie.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'Users not found',
            success: false,
            users: []
        }
    }
}