import React from 'react';
import { FaCheckCircle, FaCreditCard, FaClock, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Payment() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
     
        <div className="flex items-center gap-4 mb-12">
          <Link to={'/'}>
          <button className="p-3 bg-white/50 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-x-1 border border-emerald-100">
            <FaArrowLeft className="w-5 h-5 text-emerald-600" />
          </button>
          </Link>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Payment Successful
            </h1>
            <p className="text-emerald-700 font-medium mt-1">Your booking has been confirmed!</p>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl border border-emerald-100 p-8 md:p-12 text-center">
          
          <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl border-8 border-white/30">
            <FaCheckCircle className="w-32 h-32 md:w-40 md:h-40 text-white animate-pulse" />
          </div>

       
          <div className="space-y-6 mb-10">
            <div className="bg-gradient-to-r from-emerald-500/10 to-emerald-400/10 border-2 border-emerald-200/50 rounded-2xl p-8 backdrop-blur-sm">
              <div className="flex items-center justify-center gap-4 mb-4">
                <FaCreditCard className="w-8 h-8 text-emerald-500" />
                <span className="text-2xl font-bold text-emerald-800"></span>
              </div>
              <p className="text-emerald-700 font-semibold"> Rental - Campus Wheels</p>
              <p className="text-emerald-600 text-sm">Booking </p>
            </div>

          
            <div className="grid md:grid-cols-1 gap-4">
              
              <div className="flex flex-col items-center p-4 bg-gradient-to-br from-emerald-500/10 to-emerald-400/10 rounded-2xl shadow-lg border-2 border-emerald-200">
                <FaCheckCircle className="w-10 h-10 text-emerald-500 mb-2" />
                <span className="font-bold text-emerald-800">Confirmed</span>
                <span className="text-xs text-emerald-600">Just now</span>
              </div>
              
            </div>
          </div>

         

  
        </div>

        
        <div className="mt-12 text-center text-emerald-700">
          <p className="text-lg font-medium mb-2">Vehicle will be ready at Campus Gate #3</p>
          <p className="text-sm opacity-75">You'll receive tracking updates via SMS & Email</p>
        </div>
      </div>
    </div>
  );
}

export default Payment;
