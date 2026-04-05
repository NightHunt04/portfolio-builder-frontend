import axios from "axios";
import Cookie from "js-cookie";
import type { UserSyncResponse, PortfolioDetails } from "../types/Types";

export async function updateUserProfile(
  profileData: { portfolioDetails: PortfolioDetails },
  imageFile: File
): Promise<UserSyncResponse> {
  try {
    const formData = new FormData()
    
    if (imageFile) 
        formData.append("photo", imageFile)

    formData.append("portfolioDetails", JSON.stringify(profileData.portfolioDetails))
    const response = await axios.post("http://localhost:8000/api/user/update-profile", formData, {
      headers: {
        "Authorization": `Bearer ${Cookie.get('__session')}`,
      }
    })

    return response.data;
  } catch (error) {
    console.error("Error updating user profile:", error)
    return {
      message: "Error updating profile",
      success: false
    }
  }
}
