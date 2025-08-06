import { commonAPi } from "./commonApi"
import { serverUrl } from "./serverUrl"




export const addResume = async (reqBody)=>{
    return await commonAPi("post",`${serverUrl}/resume`,reqBody)

}
export const getAllApi = async ()=>{
    return await commonAPi("get",`${serverUrl}/resume`,"")

}
export const deleteResumeApi= async (id)=>{
    return await commonAPi("delete",`${serverUrl}/resume/${id}`,"")

}
export const getAApi = async (id)=>{
    return await commonAPi("get",`${serverUrl}/resume/${id}`,"")

}