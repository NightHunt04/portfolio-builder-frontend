import axios from "axios"
import Cookie from 'js-cookie'
import type { UserSyncResponse } from '../types/Types'

export async function syncUser(): Promise<UserSyncResponse> {
    try {
        const response = await axios.post('http://localhost:8000/api/auth/signin', {}, {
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