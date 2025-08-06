import axios from "axios"

export const commonAPi = (httpReq,url,reqBody)=>{
    const reqconf = {
        method : httpReq,
        url ,
        data :reqBody
    }
    return axios(reqconf).then((res)=>{
        return res
    }).catch((er)=>{
        return er
    })
}