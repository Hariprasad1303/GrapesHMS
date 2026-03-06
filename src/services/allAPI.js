import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

//preLoginAuthentication api
export const preLoginAuthentication=async(phoneNumber)=>{
    return await commonAPI("POST",`${serverURL}/Login/PreloginAuthentication?Phonenumber=${phoneNumber}`,"",{})
}

//user login api
export const loginAPI=async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/Login/UserLogin`,reqBody,{})
}



