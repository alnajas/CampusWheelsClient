import React from "react";
import { FaMapMarkerAlt, FaMotorcycle, FaClock, FaCheckCircle, FaRoute } from "react-icons/fa";
import Header from "../components/Header";

function Trackingpage() {
  const trackingData = {
    vehicle: {
      type: "Scooter",
      plate: "UP65 AB 1234",
      icon: <FaMotorcycle className="text-teal-600 text-6xl" />,
    },
    status: "Active",
    pickup: "North Campus Parking Lot",
    dropoff: "Main Library Entrance",
    currentLocation: "Gate No. 2",
    startTime: "2025-11-15 11:45",
    estimatedEnd: "2025-11-15 13:00",
    route: [
      "North Campus Parking Lot",
      "Academic Block B",
      "Sports Complex",
      "Gate No. 2",
      "Main Library Entrance",
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-blue-50">
      <Header />
      <div className="flex-grow px-6 py-10 flex justify-center">
        <div className="max-w-3xl w-full bg-white rounded-xl shadow-lg p-8 flex flex-col gap-6">
       
          <div className="flex flex-col items-center mb-4">
            {trackingData.vehicle.icon}
            <h2 className="text-2xl font-extrabold text-blue-900 mt-3">
              {trackingData.vehicle.type}
            </h2>
            <p className="text-gray-600 text-sm">{trackingData.vehicle.plate}</p>
          </div>

       
          <div className="flex justify-between bg-blue-100 rounded-lg shadow-sm px-5 py-4">
            <span className="flex items-center gap-2 font-semibold text-blue-800">
              <FaCheckCircle
                className={`text-2xl ${
                  trackingData.status === "Active" ? "text-green-500" : "text-gray-400"
                }`}
              />
              {trackingData.status === "Active" ? "In Progress" : trackingData.status}
            </span>
            <span className="flex items-center gap-2 text-gray-600 text-sm">
              <FaClock /> {trackingData.startTime} — {trackingData.estimatedEnd}
            </span>
          </div>

        
          <div className="mb-6">
            <h3 className="flex items-center gap-2 font-semibold text-blue-800 mb-3">
              <FaRoute className="text-blue-400" /> Route Overview
            </h3>
            <ol className="pl-6 border-l-4 border-teal-400 space-y-2">
              {trackingData.route.map((stop, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-2 font-medium ${
                    stop === trackingData.currentLocation
                      ? "text-teal-600 font-bold"
                      : "text-gray-700"
                  }`}
                >
                  <FaMapMarkerAlt
                    className={`text-xs ${
                      stop === trackingData.currentLocation ? "text-teal-600" : "text-gray-400"
                    }`}
                  />
                  {stop}
                  {stop === trackingData.currentLocation && (
                    <span className="ml-2 px-2 py-0.5 text-xs bg-teal-100 text-teal-800 rounded">
                      Current
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col md:flex-row justify-around gap-4 text-gray-700 font-semibold text-center">
            <div className="flex flex-col items-center bg-blue-100 rounded-lg px-4 py-3 w-full md:w-auto">
              <span className="mb-1">Pickup</span>
              <span>{trackingData.pickup}</span>
            </div>
            <div className="flex flex-col items-center bg-blue-100 rounded-lg px-4 py-3 w-full md:w-auto">
              <span className="mb-1">Dropoff</span>
              <span>{trackingData.dropoff}</span>
            </div>
          </div>

        
          <div className="mt-8 rounded-lg h-56 bg-teal-200 flex items-center justify-center text-teal-800 font-bold text-lg shadow-inner">
            Map 
          </div>
        </div>
      </div>
    </div>
  );
}

export default Trackingpage;
