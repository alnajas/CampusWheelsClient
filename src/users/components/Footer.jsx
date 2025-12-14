import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
 function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Campus Wheels</h3>
          <p className="text-gray-300 max-w-sm">
            Easy & friendly campus vehicle rentals. Scooters, E-Scooters, and cars for your convenience.
          </p>
        </div>
        <div>
    <h4 className="font-semibold mb-4">Quick Links</h4>
      <ul className="space-y-2 text-gray-300">
            <li><a href="/home" className="hover:underline">Home</a></li>
            <li><a href="/vehicles" className="hover:underline">Vehicles</a></li>
            <li><a href="/booking" className="hover:underline">Booking</a></li>
            <li><a href="/contact" className="hover:underline">Contact Us</a></li>
            <li><a href="/profile" className="hover:underline">My Profile</a></li>
      </ul>
        </div>
        <div>
    <h4 className="font-semibold mb-4">Contact Us</h4>
    <p className="text-gray-300">AM Road Campus, Kochi</p>
          <p className="text-gray-300">Email: support@campuswheels.edu</p>
          <p className="text-gray-300">Phone: +91-90000-12345</p>      
        </div>
        <div>
       <h4 className="font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4 text-gray-300">
            <a href="#" aria-label="Facebook" className="hover:text-blue-500"><FaFacebookF size={20} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-blue-400"><FaTwitter size={20} /></a>
            <a href="#" aria-label="Instagram" className="hover:text-pink-500"><FaInstagram size={20} /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-blue-600"><FaLinkedinIn size={20} /></a>
          </div>   
        </div>
      </div>

      <div className="mt-10 border-t border-blue-800 pt-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Campus Wheels. All rights reserved.
      </div>
    </footer>
  )
}
export default Footer
