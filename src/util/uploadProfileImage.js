import { API_ENDPOINTS } from "./apiEndpoints";



const UPLOAD_PRESET_NAME = "moneymanager";

export const uploadProfileImage = async (file) =>{
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET_NAME);
    try{
     const response = await fetch(API_ENDPOINTS.CLOUDINARY_UPLOAD, {
            method: "POST",
            body: formData
        });
        if(!response.ok){
            const ErrorData = await response.json();
           
            throw new Error("Failed to upload image");
        }
        const data = await response.json();
        return data.secure_url;
    }catch(error){
        
        throw error;
    }
}
