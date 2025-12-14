import React, { useEffect } from 'react'
import { useState } from "react";
import { FaCar,FaBicycle } from "react-icons/fa6";
import Header from '../components/Header';
import { useParams } from 'react-router-dom';
import { addbookingdetailsAPI, getbookingAPI, makePaymentAPI } from '../../services/allAPIs';
import { GiScooter } from "react-icons/gi";
import { MdElectricScooter } from "react-icons/md";
import {loadStripe} from '@stripe/stripe-js';

function Bookingpage() {
const [token,setToken]=useState('')
const [user,setUser]=useState({})
const {id}=useParams()
const [details,setDetails]=useState({
  date:"",
  time:"",
  duration:"",
  userId: "",       
    vehicleId: id, 
    totalPrice:""  

})
const {date,
  time,
  duration}=details
console.log(user);

 const getVehicleIcon = (typeicon) => {
  switch (typeicon) {
    case "car":
      return <FaCar />;
    case "scooter":
      return <GiScooter />;
    case "e-scooter":
      return <MdElectricScooter />;
       case "cycle":
            return <FaBicycle/>;
    default:
      return null;
  }
}

  const [vData,setVData]=useState({})
  const updatedToken=token.replace(/"/g,"")
    const reqHeader={Authorization:`Bearer ${updatedToken}`}
  const handleBookVehicle=async()=>{
    console.log(token);
    
    try{
      const response=await getbookingAPI(id,reqHeader)
      console.log(response);
      console.log(response?.data);
      
      setVData(response?.data)
      console.log(vData);
      
      
    }
    catch(err){
      console.log(err);
      
    }
  }

console.log(id);
console.log(details);

const addBookingDetails=async()=>{

  if(date==""||time==""||duration==""){
    alert("Please fill the form")

  }
try{
  
 const total = duration * vData.rent;
 const newDetails = {
      ...details,
      totalPrice: total,
      userId: user?._id
    };
const response=await addbookingdetailsAPI(newDetails,reqHeader)
console.log(response.data);
if(response.data){

  const stripe = await loadStripe('pk_test_51Scf68EPgKHQmUex90yIz1v1yKyscBrJ3rBKw3kfqQG1F3yyNNSZ82kAOT55l4lp8NboSFUToN9S51DhoGtcSeEo00MK5AUqFh');
console.log(stripe);
 const payresponse=await makePaymentAPI(newDetails,reqHeader)
      console.log(payresponse);
const checkoutUrl = payresponse?.data.url
console.log(checkoutUrl);

window.location.href = checkoutUrl;   // redirect directly

    //     const sessionId = response.data.sessionID;  // make sure backend returns session.id
    //       stripe.initCheckout({
    //   sessionId: sessionId
    // });


        // const sessionID = response.data.sessionID
        // const res = stripe.redirectToCheckout({
        //   sessionID
        // })
        console.log(res);
        
        if(res.error){
          console.log("Error in payment"); 
        }

}
}
catch(err){
  console.log(err);
  
}
}

useEffect(()=>{
  setUser(JSON.parse(sessionStorage.getItem('userDetails')))
  setDetails({...details,userId:user?._id})
  
setToken(sessionStorage.getItem('token'))
if(token){
  handleBookVehicle()
}
},[token])
  return (
<div>
  <Header/>
       <div className="min-h-screen bg-blue-50 flex justify-center items-start p-6">
      <form
        className="bg-white rounded-2xl shadow-xl px-8 py-10 max-w-lg w-full space-y-8"
      
      >
        <h1 className="text-2xl font-extrabold text-blue-800 mb-4">
          Book Your Campus Ride
        </h1>
    
        <div>
          <label className="block font-semibold text-gray-700 mb-2">
            {vData.type}
          </label>
          <div className="flex gap-4">
           
              <button
                type="button"
                
              >
                <span className="text-3xl mb-1">{getVehicleIcon(vData.type)}</span>
                <span className="font-medium">{vData.title}</span>
                <span className="text-sm text-gray-700 font-bold"> ₹{vData.rent}/hr</span>
              </button>
          
          </div>
        </div>
    
        <div className="flex flex-wrap gap-4">
          <div className="flex-1">
            <label className="block font-semibold text-gray-700 mb-2">
              Date
            </label>
            <input onChange={(e)=>{setDetails({...details,date:e.target.value})}}
              type="date"
              className="w-full border rounded-md px-3 py-2 focus:outline-teal-500"
              
              required
            />
          </div>
          <div className="flex-1">
            <label className="block font-semibold text-gray-700 mb-2">
              Start Time
            </label>
            <input onChange={(e)=>{setDetails({...details,time:e.target.value})}}
              type="time"
              className="w-full border rounded-md px-3 py-2 focus:outline-teal-500"
             
              required
              min="06:00"
              max="23:00"
            />
          </div>
          <div className="flex-1">
            <label className="block font-semibold text-gray-700 mb-2">
              Duration (hours)
            </label>
            <input onChange={(e)=>{setDetails({...details,duration:e.target.value})}}
              type="number"
              min={1}
              max={12}
              className="w-full border rounded-md px-3 py-2 focus:outline-teal-500"
             
              required
            />
          </div>
        </div>
        
        <div className="bg-blue-50 rounded-lg p-4 flex flex-col gap-2 text-blue-800">
          <div>
            <b>Selected:<span className='px-1 text-gray-800'>{details.date}</span><span className='px-2 font-xl text-gray-800'>{details.time}</span></b> 
          </div>
          <div>
            <b>Duration:<span className='px-1 text-gray-800'>{details.duration} Hour</span></b> 
          </div>
          <div>
            <b>Total:<span className='px-1 text-gray-800'>&#8377;{details.duration*vData.rent}</span></b> 
          </div>
        </div>
      
       <button type='button' onClick={addBookingDetails} className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white text-lg font-bold shadow hover:from-teal-700 hover:to-blue-800 transition">
          Confirm Booking
        </button>
      </form>
    </div>
</div>
  )
}

export default Bookingpage
