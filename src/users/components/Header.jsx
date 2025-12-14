import React, { useEffect } from 'react'
import { useState } from "react";
import { FaHome, FaBiking, FaCalendarAlt, FaEnvelope, FaUserShield, FaSearch, FaUserCircle } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { IoQrCodeOutline } from "react-icons/io5";

function Header() {
const [userData,setUserDta]=useState({})

const navItems = [
  { href: "/", label: "Home", icon: <FaHome /> },
  { href: "/vehicles", label: "Rentals", icon: <FaBiking /> },
  { href: "/contact", label: "Contact", icon: <FaEnvelope /> },
   { href: "/qrcode", label: "", icon: <IoQrCodeOutline/> },
    { href: "/profile", label: "", icon: <FaUserShield /> },
];
 const [menuOpen, setMenuOpen] = useState(false);
useEffect(()=>{
  setUserDta(JSON.parse(sessionStorage.getItem("userDetails")))
},[])
  return (
<nav className="bg-gradient-to-r from-blue-600 via-blue-400 to-teal-400 px-4 py-3 shadow-lg">
      <div className="flex items-center justify-between">
      
        <div className="flex items-center gap-2">
          <FaBiking  className="h-7 w-7 text-yellow-400" />
          <span className="text-white text-2xl font-extrabold tracking-tight drop-shadow">Campus Wheels</span>
        </div>

      
        {/* <div className="hidden md:flex items-center bg-white rounded-full px-3 py-1 shadow ml-5">
          <FaSearch className="h-5 w-5 text-blue-600 mr-2" />
          <input
            type="text"
            placeholder="Search rentals..."
            className="bg-transparent focus:outline-none w-32 border-none placeholder-gray-400"
          />
        </div> */}

     {userData &&
     <div className="hidden md:flex space-x-3 items-center">
          {navItems.map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-2 text-white px-3 py-2 rounded-full hover:bg-teal-500 transition"
            >
              {icon}
              <span>{label}</span>
            </a>
          ))}
          {/* <Link to={'/admin/dashboard'}><FaUserCircle className="h-7 w-7 text-white hover:text-yellow-300 cursor-pointer" /></Link> */}
          

        </div>
     }
        
{
  !userData &&
<Link to={'/login'}>
  <button  type='button' className='leading-relaxed rounded-sm bg-teal-700 hover:bg-teal-800 text-white px-3 py-1 border-1-white'>Login</button>

</Link>
}
 
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>

 
      {menuOpen && (
        <div className="md:hidden mt-2 bg-gradient-to-r from-blue-700 to-teal-400 rounded-xl shadow space-y-2 py-3 px-1">
          {navItems.map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-2 text-white px-3 py-2 rounded-full hover:bg-teal-500 transition"
            >
              {icon}
              <span>{label}</span>
            </a>
          ))}
          <div className="flex items-center px-3 mt-3 bg-white rounded-full">
            <FaSearch className="h-5 w-5 text-blue-600 mr-2" />
            <input
              type="text"
              placeholder="Search rentals..."
              className="bg-transparent focus:outline-none w-full py-1"
            />
          </div>
        </div>
      )}
    </nav>
  );
};
 

export default Header
