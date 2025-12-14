import React, { useState } from 'react';
import { FaUserCircle, FaBars,FaBiking } from 'react-icons/fa';
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
 
} from "flowbite-react";
import { useNavigate } from "react-router-dom";
 function AdminHeader() {
  const navigate=useNavigate()
  const [menuOpen, setMenuOpen] = useState(false);
const logout = () => {
  sessionStorage.clear();  
  navigate("/");            
};
  return (
    <header className="bg-teal-900 text-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
     
        <div className="flex items-center space-x-3">
           <FaBiking  className="h-7 w-7 text-yellow-400" /><span className="font-bold text-2xl tracking-wide">Campus Admin</span>
        </div>

    
        <nav className="hidden md:flex space-x-6 font-semibold items-center">
          <a href="/admin/dashboard" className="hover:text-teal-400">Dashboard</a>
          <a href="/admin/booking" className="hover:text-teal-400">Bookings</a>
          <a href="/admin/users" className="hover:text-teal-400">Users</a>
          <a href="/admin/vehicles" className="hover:text-teal-400">Vehicles</a>
          <a href="/admin/reports" className="hover:text-teal-400">Reports</a>
        </nav>

      
        <button
          className="md:hidden text-white text-2xl bg-teal-900"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <FaBars />
        </button>

 <div className="flex md:order-2 ">
        <Dropdown className='bg-teal-700'
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img="https://cdn.icon-icons.com/icons2/3446/PNG/512/account_profile_user_avatar_icon_219236.png" rounded />
          }
        >
          <DropdownHeader className='bg-teal-700 hover:bg-teal-700'>
            <span className="block text-sm">Admin</span>
            
          </DropdownHeader>
          <DropdownItem href='/admin/profile' className='bg-teal-700 hover:bg-teal-700'>Profile</DropdownItem>
          
          <DropdownDivider />
          <DropdownItem className='bg-teal-700 hover:bg-teal-700'>
            <button onClick={logout}>Log Out</button>
          </DropdownItem>
        </Dropdown>
      
      </div>
    
        {/* <div className="hidden md:flex items-center space-x-2 cursor-pointer">
          
          <span className="font-medium">Admin</span>
        </div> */}
      </div>

  
      {menuOpen && (
        <nav className="md:hidden bg-teal-800 py-4 px-6 space-y-4 font-semibold z-10">
          <a href="/admin/dashboard" className="block hover:text-teal-400">Dashboard</a>
          <a href="/admin/bookings" className="block hover:text-teal-400">Bookings</a>
          <a href="/admin/users" className="block hover:text-teal-400">Users</a>
          <a href="/admin/vehicles" className="block hover:text-teal-400">Vehicles</a>
          <a href="/admin/reports" className="block hover:text-teal-400">Reports</a>
         
        </nav>
      )}
    </header>
  );
}
export default AdminHeader
