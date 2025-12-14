import React, { useEffect, useState } from 'react';
import { FaUserCircle, FaPen } from "react-icons/fa";
import EditProfile from './EditProfile';
import { getUserDetailsAPI } from '../../services/allAPIs'

function SettingPge() {

const [userData,setUserData]=useState({})
const [token,setToken]=useState('')
console.log(userData);
const uploadFile=async(e)=>{
console.log(e);

}
const userDetails=async()=>{
  const updatedToken=token.replace(/"/g,"")
  const reqHeader={Authorization:`Bearer ${updatedToken}`}
  try{
    const response=await getUserDetailsAPI(reqHeader)
  setUserData(response.data)
  console.log(userData);
  }
  catch(err){
    console.log(err);
    
  }
  
}
useEffect(()=>{

setToken(sessionStorage.getItem('token'))
if(token){
  userDetails()
}
},[token])
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-emerald-50 p-4 lg:p-0">
      <div className="max-w-md mx-auto lg:ml-8 lg:mr-8">
       
        <div className="bg-white/90 shadow-xl border border-teal-100 p-8 mb-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-teal-700 mb-2">
              Personal Info
            </h2>
            <p className="text-teal-700 font-medium">Manage your account details</p>
          </div>

        
          <div className="flex flex-col items-center mb-8 relative group">
            <div className="relative">
              {userData.profile ? (
                <img 
                  src={`http://localhost:3000/uploads/${userData.profile}`} 
                  alt="Profile" 
                  className="w-28 h-28 md:w-32 md:h-32 rounded-3xl object-cover shadow-2xl "
                />
              ) : (
                <div className="w-28 h-28 md:w-32 md:h-32 bg-gradient-to-br from-teal-400 to-teal-500 rounded-3xl flex items-center justify-center text-4xl md:text-5xl text-white shadow-2xl border-4 border-teal-200/50">
                  <FaUserCircle />
                </div>
              )}
              
             
            </div>
            
            <EditProfile userData={userData} setUserData={setUserData} />
          </div>

         
          <div className="space-y-6">
          
                <div className="group">
                  <label className="block text-teal-800 font-bold text-lg mb-3 flex items-center gap-2">
                   
                    Full Name
                  </label>
                  <div className="text-2xl font-bold text-teal-900 bg-gradient-to-r from-teal-100 to-emerald-100 px-6 py-4 rounded-2xl border-2 border-teal-200/50 backdrop-blur-sm shadow-md">
                    {userData?.username}
                  </div>
                </div>

                <div className="group">
                  <label className="block text-teal-800 font-bold text-lg mb-3 flex items-center gap-2">
                  
                    User ID
                  </label>
                  <div className="flex items-center justify-between p-6 bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border-2 border-teal-200 rounded-2xl shadow-lg">
                    <span className="text-xl font-semibold text-teal-900  max-w-[300px]">
                      {userData?._id}
                    </span>
                    
                  </div>
                </div>

         
                <div className="group">
                  <label className="block text-teal-800 font-bold text-lg mb-3 flex items-center gap-2">
                   
                    Email Address
                  </label>
                  <div className="flex items-center justify-between p-6 bg-gradient-to-r from-teal-500/10 to-teal-400/10 border-2 border-teal-200 rounded-2xl shadow-lg">
                    <span className="text-xl font-semibold text-teal-900  max-w-[300px]">
                      {userData?.email}
                    </span>
                   
                  </div>
                </div>

             
            
            
          </div>
        </div>

        
        
      </div>
    </div>
  );
}

export default SettingPge;
