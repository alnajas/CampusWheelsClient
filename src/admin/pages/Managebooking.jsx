import React, { useState } from "react";
import AdminDashBoard from "./AdminDashBoard";
import AdminHeader from "../components/AdminHeader";
import { useEffect } from "react";
import {  CancelAdminBookingAPI, getadminbookingAPI } from "../../services/allAPIs";
import { ImCross } from "react-icons/im";
import { FaCircleCheck } from "react-icons/fa6";
 function Managebooking() {
  const [bookings, setBookings] = useState([]);
const [token,setToken]=useState('')
console.log(token);
const updatedToken=token.replace(/"/g,"")
const reqHeader={Authorization:`Bearer ${updatedToken}`}
  const getBookingDetails=async()=>{
try{
  const response=await getadminbookingAPI(reqHeader)
  console.log(response?.data);
  setBookings(response?.data)
  
}
catch(err){
  console.log(err);
  
}
  }
  const cancelBooking=async(id)=>{
try{
const response=await CancelAdminBookingAPI(id,bookings,reqHeader)
console.log(response.data);

}
catch(err){
  console.log(err);
  
}
  }
useEffect(()=>{
setToken(sessionStorage.getItem('token'))
if(token){
  getBookingDetails()
}
},[token])
  return (
 <div>
  <AdminHeader/>
  <div className="min-h-screen bg-gray-50 p-8 mx-auto mt-8">
    <h1 className="text-4xl font-bold mb-8 text-teal-900 w-fit mt-5 ">Manage Bookings</h1>
    
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Booking ID</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">User</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Vehicle</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Start Date</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Duration</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {bookings.map((b) => (
              <tr key={b._id} className={`hover:bg-gray-50 transition-colors ${b.status === "Cancelled" ? "opacity-50 line-through" : ""}`}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {b._id.slice(-8)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-teal-800 font-semibold text-sm">
                        {b.userId?.username?.[0]?.toUpperCase()}
                      </span>
                    </div>
                    {b.userId?.username}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-3 py-1 bg-teal-100 text-teal-800 text-sm font-medium rounded-full">
                    {b.vehicleId?.vehicleNo}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Date(b.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {b.duration} hrs
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    b.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                    b.status === "cancelled" ? "bg-red-100 text-red-800" :
                    b.status === "completed" ? "bg-green-100 text-green-800" :
                    "bg-gray-100 text-gray-800"
                  }`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  {b.status === "pending" && (
                    <button 
                      onClick={()=>cancelBooking(b._id)}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium shadow-sm"
                    >
                      Cancel
                    </button>
                  )}
                  {b.status === "cancelled" && (
                    <span className="text-gray-500">
                      <ImCross />
                    </span>
                  )}
                  {b.status === "completed" && (
                    <span className="text-green-600">
                      <FaCircleCheck size={20} />
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>


  );
}

export default Managebooking