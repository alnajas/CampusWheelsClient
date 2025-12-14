"use client";
import { Pagination } from "flowbite-react";
import React, { useContext, useEffect, useState } from 'react';
import { FaMotorcycle, FaBicycle, FaCar,} from "react-icons/fa";
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { MdAirlineSeatReclineNormal } from "react-icons/md";
import { GiScooter } from "react-icons/gi";
import { getVehicleAPI } from '../../services/allAPIs';
import { searchContext } from "../../contextShareAPI/ContextShare";
  import { MdElectricScooter } from "react-icons/md";

function VehicleList() {
  const [token,setToken]=useState('')
  const [filters, setFilters] = useState({
  seats: 'Any',
  type: 'Any'
});
  const [vehicles,setVehicles]=useState([])
  const [tempData,setTempData]=useState([])
  const {searchKey,setSearchKey}=useContext(searchContext)
console.log(searchKey);

  const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 6; 

  const totalPages = Math.max(1,Math.ceil(vehicles.length / itemsPerPage))

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = vehicles.slice(startIndex, startIndex + itemsPerPage);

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
};
const getAllVehicles=async(searchKey,token)=>{
const updatedToken=token.replace(/"/g,"")
      const reqHeader={Authorization:`Bearer ${updatedToken}`}
      try{
        const response=await getVehicleAPI(searchKey,reqHeader)
        console.log(response );
        setVehicles(response.data)
        // console.log();
         setTempData(response.data)
        

      }
      catch(err){
        console.log(err);
        
      }
}

const applyFilters = () => {
  const filtered = tempData.filter(item => {
    const seatMatch = filters.seats === 'Any' || item.noOfSeats == filters.seats;
    const typeMatch = filters.type === 'Any' || item.type === filters.type;

    return seatMatch && typeMatch;
  });

  setVehicles(filtered);
};

const handleFilterSeats=async(seats)=>{
  console.log(seats);
//  if(seats=='Any')
//  {
//   setVehicles(tempData)
//  }

//   else{
//      setVehicles(tempData.filter(item=>item.noOfSeats==seats))
//   }
setFilters(prev=>({...prev,seats}))
}
const handleFiltertype=async(type)=>{
  console.log(type);
//  if(type=='Any')
//  {
//   setVehicles(tempData)
//  }

//   else{
//      setVehicles(tempData.filter(item=>item.type==type))
//   }
setFilters(prev=>({...prev,type}))
}


useEffect(()=>{
   setToken(sessionStorage.getItem('token'))
    if(token){
  getAllVehicles(searchKey,token)
    }
},[searchKey,token])
useEffect(() => {
  applyFilters();
  setCurrentPage(1)
}, [filters]);
  return (
  <div>
        <Header/>
    <div className="min-h-screen bg-teal-50 px-6 py-10 flex flex-col items-center">
      
                  <form  className="flex items-center bg-white rounded-sm shadow-lg px-5 py-3 gap-3 max-w-md mx-auto md:mx-0 mt-1 mb-3">
                   
                    <input
                    value={searchKey}
                    onChange={(e)=>{setSearchKey(e.target.value)}}
                      type="text"
                      placeholder="Search vehicles"
                      className="flex-grow bg-transparent px-3 py-2 focus:outline-none border-none text-gray-700 placeholder-gray-400"
                      aria-label="Search campus rentals"
                    />
                    <button className="px-6 py-2 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-800 transition">
                      Search
                    </button>
                  </form>
      <div className="max-w-7xl w-full flex flex-col md:flex-row gap-6">
      
        <div className="md:w-1/4 bg-white rounded-xl shadow-md p-6 h-[50vh]">
          <h4 className="text-xl font-bold text-blue-900 mb-4">Filter Your Requirement</h4>
          <div className="mb-4">
            <label className="text-gray-700 font-semibold mb-2 flex items-center"><span className="mr-2"><MdAirlineSeatReclineNormal /></span> Seats</label>
            <select id='myselect' onChange={(e)=>{handleFilterSeats(e.target.value)}} className="w-full rounded-lg border px-3 py-2 text-gray-600">
              <option value="Select" hidden>Select</option>
              <option value="Any">Any</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="4">4</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="text-gray-700 font-semibold mb-2 flex items-center"><span className="mr-2">🚗</span> Type</label>
            <select onChange={(e)=>{handleFiltertype(e.target.value)}} className="w-full rounded-lg border px-3 py-2 text-gray-600">
              <option value="Any">Any</option>
              <option value="car" >car</option>
              <option value="e-scooter">e-scooter</option>
              <option value="scooter">scooter</option>
              <option value="cycle">cycle</option>
            </select>
          </div>
  
        </div>

      
        <div className="md:w-3/4 flex flex-col gap-6">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-lg text-gray-700">
              Total Vehicle Finds: <span className="font-bold text-blue-900">{vehicles.length}</span>
            </span>
           
          </div>
   

             <div className="flex flex-col gap-4">
    
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {currentItems.map(v=> (
              <div key={v._id} className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:shadow-xl hover:scale-105 transition relative">
              
                {/* <button className="absolute right-4 top-4 text-orange-500 text-xl hover:text-red-600" aria-label="Add to favorites">♥</button> */}
                <span className="text-4xl mb-3"><span className="text-4xl mb-3">
  {getVehicleIcon(v.type)}
</span></span>
                <h3 className="font-bold text-teal-700 text-xl mb-2">{v.title}</h3>
                <h2 className="font-bold text-gray-700 text-xl mb-2">{v.type}</h2>
                <p className="text-gray-600 mb-2 text-center">{v.abstract}</p>
                
                <div className="flex gap-2 justify-center items-center mb-2">
                  
                  <span className="ml-2 font-medium text-gray-500">{v.gender}</span>
                </div>
                <div className="mb-2 text-gray-600">
                  <span><b>Seats:</b> {v.noOfSeats}</span>
                 
                </div>
                <div className="mb-2 text-gray-700">
                 
                  <span><b>Rent:</b>  ₹{v.rent}/Hr</span>
                </div>
              
                {v.available && (
                  <span className="absolute left-4 top-4 bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-xs font-bold border border-teal-300">
                    FOR RENT
                  </span>
                )}
             {v.available?
             <Link to={`/booking/${v._id}`}>
                <button className="mt-2 px-4 py-2 rounded-lg bg-gradient-to-r from-teal-500 to-blue-600 text-white text-lg font-bold shadow hover:from-teal-700 hover:to-blue-800 transition">
                  Booking
                </button>
                </Link>
             :
             <button className="mt-2 px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-orange-600 text-white text-lg font-bold shadow hover:from-red-700 hover:to-orange-800 transition">
                  Not Available
                </button>
             }
                
              </div>
            ))}
          </div>

     
<div className="mb-0">
      <Pagination
  layout="pagination"
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
  previousLabel=" Previous"
  nextLabel="Next"
  showIcons
  theme={{
    pages: {
      base: "flex items-center justify-center text-sm",

     
      previous: {
        base:
          "flex items-center bg-emerald-500 text-white px-3 py-1 rounded hover:bg-emerald-600",
        icon: "h-4 w-4",
      },

     
      next: {
        base:
          "flex items-center bg-emerald-500 text-white px-3 py-1 rounded hover:bg-emerald-600",
        icon: "h-4 w-4",
      },

      
      selector: {
        base:
          "px-3 py-1 border text-gray-700 hover:bg-emerald-100",
        active:
          "px-3 py-1 bg-emerald-600 text-white border border-emerald-700",
      },
    },
  }}
/>
</div>


    </div>

        </div>
      </div>
    </div>
  </div>
  );
}

export default VehicleList;
