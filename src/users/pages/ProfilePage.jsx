import React, { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import Header from "../components/Header";
import SettingPge from "../components/SettingPge";
import { getbookingdetailsAPI, getUserDetailsAPI } from "../../services/allAPIs";

import {  FaCar, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaRupeeSign } from "react-icons/fa";

function ProfilePage() {
  const [rentalHistory,setRentalHistory]=useState([])
 const [token,setToken]=useState('')

 const getdetails=async()=>
 {
console.log(token);
const updatedToken=token.replace(/"/g,"")
const reqHeader={Authorization:`Bearer ${updatedToken}`}
try{
const response=await getbookingdetailsAPI(reqHeader)
console.log(response?.data);
setRentalHistory(response?.data)
}
catch(err){
  console.log(err);
  
}

 }




useEffect(()=>{
setToken(sessionStorage.getItem('token'))
if(token){
getdetails()

}
},[token])
  return (
 <>
      <Header />
      <div className="flex mt-0 bg-gradient-to-br from-teal-50 to-emerald-50 min-h-screen">
      
        <div className="w-1/4 hidden lg:block">
          <SettingPge />
        </div>

    
        <div className="w-full lg:w-3/4 min-h-screen p-4 lg:p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            
        
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-teal-100 p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-teal-500 to-teal-600 rounded-3xl flex items-center justify-center text-4xl md:text-5xl text-white shadow-2xl border-4 border-white/50">
                    <FaUserCircle />
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-700 to-teal-900 bg-clip-text text-transparent mb-2">
                    Rental History
                  </h1>
                  <p className="text-teal-700 font-medium text-lg">
                    Track all your campus vehicle rentals
                  </p>
                </div>
              </div>
            </div>

          
            <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl border border-teal-100 p-8 md:p-12">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Your Rentals
                </h2>
                <div className="flex items-center gap-2 text-sm text-teal-600 font-medium">
                  <FaClock className="w-4 h-4" />
                  Updated {new Date().toLocaleDateString()}
                </div>
              </div>

              {!rentalHistory?  (
                <div className="text-center py-20">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-teal-100 to-emerald-100 rounded-3xl flex items-center justify-center mb-6">
                    <FaCar className="w-16 h-16 text-teal-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-700 mb-2">No rentals yet</h3>
                  <p className="text-gray-500 mb-6 max-w-md mx-auto">
                    Your rental history will appear here once you book your first campus vehicle.
                  </p>
                  <button className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                    Book Now
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-4xl table-auto">
                    <thead>
                      <tr className="bg-gradient-to-r from-teal-500/10 to-emerald-500/10 backdrop-blur-sm">
                        <th className="px-6 py-4 text-left text-xl font-bold text-teal-800 rounded-l-2xl">
                          <div className="flex items-center gap-3">
                            <FaCar className="w-5 h-5" />
                            Vehicle
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left text-xl font-bold text-teal-800">
                          <div className="flex items-center gap-2">
                            <FaCalendarAlt className="w-5 h-5" />
                            Date
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left text-xl font-bold text-teal-800">
                          <div className="flex items-center gap-2">
                            <FaClock className="w-5 h-5" />
                            Duration
                          </div>
                        </th>
                       
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-teal-100">
                      {rentalHistory.map((r) => (
                        <tr 
                          key={r._id }
                          className="hover:bg-teal-50/50 transition-all duration-200 group"
                        >
                          <td className="px-6 py-2 font-semibold text-teal-900">
                            <div className="flex items-center ">
                              
                              <span className="font-bold text-lg">{r.vehicleId?.vehicleNo}</span>
                            </div>
                          </td>
                          <td className="px-6 py-2 text-teal-800 font-medium">
                            {r.date && new Date(r.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-2">
                            <span className="inline-flex items-center gap-1 px-4 py-2 bg-emerald-100 text-emerald-800 font-semibold rounded-2xl text-lg">
                              <FaClock className="w-4 h-4" />
                              {r.duration || 0} hrs
                            </span>
                          </td>
                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfilePage;
