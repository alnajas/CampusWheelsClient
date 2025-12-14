import React from 'react';
import { 
  FaUsers, FaCar, FaClipboardList, FaChartLine, 
  FaCheckCircle, FaTimesCircle 
} from "react-icons/fa";
import AdminHeader from '../components/AdminHeader';
import { useState } from 'react';
import { getadminbookingAPI, getadminUsersAPI, getadminVehicleAPI } from '../../services/allAPIs';
import { useEffect } from 'react';

export default function AdminDashBoard() {
const [uNo,setUNo]=useState({})
const [vNo,setVNo]=useState({})

 const [booking,setBooking]=useState([])
const [token,setToken]=useState('')
console.log(token);
const updatedToken=token.replace(/"/g,"")
const reqHeader={Authorization:`Bearer ${updatedToken}`}
  const getBookingDetails=async()=>{
try{
  const response=await getadminbookingAPI(reqHeader)
  console.log(response?.data);
  setBooking(response?.data)
  
}
catch(err){
  console.log(err);
  
}
  }
  const users=async()=>{
    const response=await getadminUsersAPI(reqHeader)
    setUNo(response.data)
  }
   const vehicles=async()=>{
    const response=await getadminVehicleAPI(reqHeader)
    setVNo(response.data)
  }
useEffect(()=>{
setToken(sessionStorage.getItem('token'))
if(token){
  getBookingDetails()
  users()
  vehicles()
}
},[token])
  return (
    <div className="bg-gray-100 min-h-screen">
      <AdminHeader />

      <section className="p-8 max-w-7xl mx-auto mt-8">

   
        <h1 className="text-4xl font-extrabold text-gray-900 mb-10 tracking-tight">
          Admin Dashboard
        </h1>

   
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        
            <div
              
              className={`rounded-xl shadow-lg p-6 text-white flex items-center gap-5 hover:shadow-2xl transition transform hover:-translate-y-1 bg-teal-700`}
            >
              <div className="text-5xl opacity-90"><FaUsers /></div>
              <div>
                <h2 className="text-3xl font-bold">{uNo.length}</h2>
                <p className="uppercase tracking-wider text-sm opacity-90 font-medium">Total Users</p>
              </div>
            </div>
            <div
              
              className={`rounded-xl shadow-lg p-6 text-white flex items-center gap-5 hover:shadow-2xl transition transform hover:-translate-y-1 bg-teal-700`}
            >
              <div className="text-5xl opacity-90"><FaCar /></div>
              <div>
                <h2 className="text-3xl font-bold">{vNo.length}</h2>
                <p className="uppercase tracking-wider text-sm opacity-90 font-medium">Total Vehicles</p>
              </div>
            </div>
            <div
              
              className={`rounded-xl shadow-lg p-6 text-white flex items-center gap-5 hover:shadow-2xl transition transform hover:-translate-y-1 bg-teal-700`}
            >
              <div className="text-5xl opacity-90"><FaClipboardList /></div>
              <div>
                <h2 className="text-3xl font-bold">{booking.length}</h2>
                <p className="uppercase tracking-wider text-sm opacity-90 font-medium">Total Bookings</p>
              </div>
            </div>
         
        </div>

      
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Recent Bookings</h2>
            <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 shadow-md">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-200 text-gray-700 text-left">
                  <th className="py-3 px-4 font-semibold">Booking ID</th>
                  <th className="py-3 px-4 font-semibold">User</th>
                  <th className="py-3 px-4 font-semibold">Vehicle</th>
                  <th className="py-3 px-4 font-semibold">Duration</th>
                  <th className="py-3 px-4 font-semibold">Start Time</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody>
                {booking.map((booking) => (
                  <tr
                    key={booking._id}
                    className="border-b border-gray-200 hover:bg-gray-100 transition"
                  >
                    <td className="py-3 px-4 font-medium">{booking._id}</td>
                    <td className="py-3 px-4 capitalize">{booking.userId?.username}</td>
                    <td className="py-3 px-4">{booking.vehicleId?.vehicleNo}</td>
                    <td className="py-3 px-4">{booking.duration}</td>
                    <td className="py-3 px-4">{booking.time}</td>

                    <td className="py-3 px-4">
                      {booking.status === "pending" ? (
                        <span className="flex items-center gap-2 text-green-600 font-semibold">
                          <FaCheckCircle /> pending
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 text-gray-600 font-semibold">
                          <FaTimesCircle /> Completed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>
    </div>
  );
}
