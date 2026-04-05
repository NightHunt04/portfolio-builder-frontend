import axios from "axios"
import Cookies from "js-cookie"
import type { GetChatMessageResponse } from "../types/Types"

export async function getChatMessages(sessionId: string): Promise<GetChatMessageResponse> {
    try {
        const response = await axios.get(`http://localhost:8000/api/chatMessage/all/${sessionId}`, {
            headers: {
                'Authorization': `Bearer ${Cookies.get('__session')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        return {
            chatHistory: [],
            success: false,
            message: "Failed to fetch chat history"
        }
    }
}