import React, { useEffect, useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import Header from "../components/Header";
import { sendMessageAPI } from "../../services/allAPIs";

function Contact() {
const [message,setMessage]=useState({
name:"",
email:"",
subject:"",
message:""
})
console.log(message);

const handleSendMessage=async()=>{
try{
  const response=await sendMessageAPI(message)
  console.log(response?.data);
  
}
catch(err){
  console.log(err);
  
}
}


  return (
<div>
  <Header/>
      <div className="min-h-screen bg-blue-50 py-12 flex flex-col items-center px-4">
      <h2 className="text-4xl font-extrabold text-blue-900 mb-6">Contact Us</h2>
      <p className="mb-10 text-lg text-gray-700 max-w-xl text-center">
        Have questions, need support, or want to partner with Campus Wheels? Reach out—we’re here to help make your campus ride experience smooth and easy.
      </p>

      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl flex flex-col md:flex-row p-8 md:p-14 gap-10">
      
        <div className="md:w-1/2 flex flex-col justify-between bg-gradient-to-tr from-teal-100 to-blue-50 rounded-xl p-8 shadow-inner">
          <div>
            <h3 className="text-2xl font-extrabold text-teal-700 mb-6">
              Campus Wheels Office
            </h3>
            <div className="mb-5 flex items-center gap-3 text-blue-700 font-semibold text-lg">
              <FaMapMarkerAlt className="text-teal-600" />
               Main Ground, Campus Center
            </div>
            <div className="mb-4 flex items-center gap-3 text-blue-700 font-semibold text-lg">
              <FaEnvelope className="text-teal-600" />
              rentals@campuswheels.com
            </div>
            <div className="mb-6 flex items-center gap-3 text-blue-700 font-semibold text-lg">
              <FaPhone className="text-teal-600" />
              +91-90000-00001
            </div>
          </div>
          <p className="text-sm text-blue-800 italic">
            Support available Mon–Sat, 6am to 11pm<br />
            For urgent help, visit the office during working hours.
          </p>
        </div>

      
        <form className="md:w-1/2 space-y-6" >
          <div>
            <label className="block text-gray-800 font-semibold mb-2">Your Name</label>
            <input onChange={(e)=>{setMessage({...message,name:e.target.value})}}
              type="text"
              name="name"
              placeholder="Enter your full name"
              required
              className="w-full border border-gray-300 rounded-lg px-5 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
            />
          </div>
          <div>
            <label className="block text-gray-800 font-semibold mb-2">Email Address</label>
            <input onChange={(e)=>{setMessage({...message,email:e.target.value})}}
              type="email"
              name="email"
              placeholder="example@mail.com"
              required
              className="w-full border border-gray-300 rounded-lg px-5 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
            />
          </div>
          <div>
            <label className="block text-gray-800 font-semibold mb-2">Subject</label>
            <input onChange={(e)=>{setMessage({...message,subject:e.target.value})}}
              type="text"
              name="subject"
              placeholder="Enter subject"
              required
              className="w-full border border-gray-300 rounded-lg px-5 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
            />
          </div>
          <div>
            <label className="block text-gray-800 font-semibold mb-2">Your Message</label>
            <textarea onChange={(e)=>{setMessage({...message,message:e.target.value})}}
              name="message"
              placeholder="Write your message here..."
              required
              className="w-full border border-gray-300 rounded-lg px-5 py-3 placeholder-gray-400 min-h-[120px] resize-none focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
            />
          </div>
          <button onClick={handleSendMessage}
            type="button"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white font-extrabold text-lg hover:from-teal-600 hover:to-blue-700 transition"
          >
            Send Message
          </button>
         
            <p className="text-green-600 text-center font-semibold mt-4 animate-fade-in">
         
            </p>
          
        </form>
      </div>
    </div>
</div>
  );
}

export default Contact;
