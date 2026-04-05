import axios from "axios"
import Cookie from "js-cookie"

export async function addCustomSection(
  title: string,
  description: string,
  file: File | null
): Promise<{ message: string, success: boolean }> {
  try {
    const formData = new FormData()
    
    if (file) formData.append("media", file)

    formData.append("title", title ?? "")
    formData.append("description", description ?? "")

    const response = await axios.post("http://localhost:8000/api/customSection/create", formData, {
      headers: {
        "Authorization": `Bearer ${Cookie.get('__session')}`,
      }
    })

    return response.data
  } catch (error) {
    console.error("Error adding custom section:", error)
    return {
      message: "Error adding custom section",
      success: false
    }
  }
}
