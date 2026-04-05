import axios from "axios";
import Cookie from "js-cookie";

export async function uploadCertificate(
  description: string,
  certificate: File
): Promise<{ message: string, success: boolean }> {
  try {
    const formData = new FormData()
    
    if (certificate) formData.append("certificate", certificate)

    formData.append("description", description ?? "")

    const response = await axios.post("http://localhost:8000/api/certification/upload", formData, {
      headers: {
        "Authorization": `Bearer ${Cookie.get('__session')}`,
      }
    })

    return response.data;
  } catch (error) {
    console.error("Error uploading certificate:", error)
    return {
      message: "Error uploading certificate",
      success: false
    }
  }
}
