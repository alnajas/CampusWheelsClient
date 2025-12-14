import { useEffect, useState } from 'react'

import './App.css'
import { Route, Routes } from 'react-router-dom'
import HomePage from './users/pages/HomePage'

import Bookingpage from './users/pages/Bookingpage'
import Contact from './users/pages/Contact'
import Vehiclelist from './users/pages/Vehiclelist'
import ProfilePage from './users/pages/ProfilePage'

import Trackingpage from './users/pages/Trackingpage'

import AdminDashBoard from './admin/pages/AdminDashBoard'
import Managebooking from './admin/pages/Managebooking'
import ManageUser from './admin/pages/ManageUser'
import Managevehicles from './admin/pages/Managevehicles'
import Auth from './pages/Auth'
import Reports from './admin/pages/Reports'
import Preloader from './components/Preloader'
import QrPage from './users/pages/QrPage'
import Payment from './users/pages/Payment'
import PageNotFound from './pages/PageNotFound'
import AdminPro from './admin/pages/AdminPro'


function App() {
 
const [isLoading,setIsLoading]=useState(false)

useEffect(()=>{
setTimeout(() => {
  setIsLoading(true)
}, 3000)
},[])
  return (
    <>
  
     <Routes>
      <Route path='' element={isLoading?<HomePage/>:<Preloader/>}/>
     <Route path='register' element={<Auth register/>}/>
      <Route path='login' element={<Auth/>}/>
      <Route path='booking/:id' element={<Bookingpage/>}/>
         <Route path='contact' element={<Contact/>}/>
          <Route path='vehicles' element={<Vehiclelist/>}/>
           <Route path='payment' element={<Payment/>}/>
          <Route path='profile' element={<ProfilePage/>}/>
          
            <Route path='tracking' element={<Trackingpage/>}/>
            <Route path='qrcode' element={<QrPage/>}/>
            <Route path='/admin/dashboard' element={<AdminDashBoard/>}/>
             <Route path='/admin/booking' element={<Managebooking/>}/>
             <Route path='/admin/users' element={<ManageUser/>}/>
             <Route path='/admin/vehicles' element={<Managevehicles/>}/>
             <Route path='/admin/reports' element={<Reports/>}/>
              <Route path='/admin/profile' element={<AdminPro/>}/>
             <Route path='*' element={<PageNotFound/>}/>
             
     </Routes>
    </>
  )
}

export default App
