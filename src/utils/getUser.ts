import axios from "axios"
import Cookie from 'js-cookie'
import type { UserResponse } from '../types/Types'

export async function getUser(): Promise<UserResponse> {
    try {
        const response = await axios.get('http://localhost:8000/api/user/get-profile', {
            headers: {
                'Authorization': `Bearer ${Cookie.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            message: 'User not found',
            success: false
        }
    }
}