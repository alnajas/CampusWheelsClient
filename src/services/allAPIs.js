import commonAPI from "./commmonAPI";
import {serverURL} from './serverURL'
export const registerUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}
export const loginUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}
export const googleLoginUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/googlelogin`,reqBody,{})
}
export const addVehicleAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addvehicle`,reqBody,reqHeader)
}
export const getVehicleAPI=async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getvehicle?search=${searchKey}`,{},reqHeader)
}

export const getadminVehicleAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/adminvehicle`,{},reqHeader)
}
export const getadminUsersAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/adminusers`,{},reqHeader)
}
export const getbookingAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/vehiclebooking/${id}`,{},reqHeader)
}
export const addbookingdetailsAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/booking`,reqBody,reqHeader)
}
export const getbookingdetailsAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getbookingdetails`,{},reqHeader)
}
export const sendMessageAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/sendmail`,reqBody,{})
}
export const getadminbookingAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getadminbooking`,{},reqHeader)
}
export const deleteAdminVehicleAPI=async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deleteVehicle/${id}`,{},reqHeader)
}
export const getUserDetailsAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getUserDetails`,{},reqHeader)
}
export const updateUserAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/updateUser`,reqBody,reqHeader)
}
export const makePaymentAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/makePayment`,reqBody,reqHeader)
}
export const updateAdminUsersAPI=async(id,reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/updateAdminUser/${id}`,reqBody,reqHeader)
}
export const CancelAdminBookingAPI=async(id,reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/cancelBooking/${id}`,reqBody,reqHeader)
}
export const getAdminDetailsAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/AdminDetails`,{},reqHeader)
}
export const updateAdminAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/updateAdmin`,reqBody,reqHeader)
}