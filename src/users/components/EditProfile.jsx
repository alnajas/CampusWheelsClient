"use client";

import React, { useEffect, useState } from "react";
import { Button, Checkbox, Label, Modal, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import { FaPen } from "react-icons/fa";
import {  FaCamera, FaUserCircle, FaGlobe, FaIdCard, FaEnvelope } from 'react-icons/fa';
import { updateUserAPI } from "../../services/allAPIs";
function EditProfile({userData,setUserData}) {
  console.log(userData);
  const [token,setToken]=useState('')
      const [openModal, setOpenModal] = useState(false);
      const [preview,setPreview]=useState('')
 function onCloseModal() {
    setOpenModal(false);
 
  }
  const handleUpdate=async()=>{
 const updatedToken=token.replace(/"/g,"")
  const reqHeader={Authorization:`Bearer ${updatedToken}`}
  const reqBody =new FormData()
  for(let key in userData)
  {
    reqBody.append(key,userData[key])
  }
try{
    const response=await updateUserAPI(reqBody,reqHeader)
  setUserData(response.data)
setOpenModal(false)
  }
  catch(err){
    console.log(err);
    
  }

  }
  const uploadFile=async(e)=>{
console.log(e);
setUserData({...userData,profile:e.target.files[0]})
console.log(userData.profile);
const url=URL.createObjectURL(e.target.files[0])
setPreview(url)
setUserData({...userData,profile:e.target.files[0]})


  }
  useEffect(()=>{
    setToken(sessionStorage.getItem('token'))
  },[])
  return (
    <div>
         <button type="button" onClick={() => setOpenModal(true)} className="absolute -bottom-3 -right-3 bg-teal-500 hover:bg-teal-600 p-3 rounded-2xl shadow-xl cursor-pointer transition-all duration-300 group-hover:scale-110 border-4 border-white"   aria-label="Edit photo">
                      <FaPen className="text-xs"/>
                    </button>
     <Modal show={openModal} size="md" onClose={onCloseModal} popup  className="bg-gray-600">
        <ModalHeader className="bg-gray-400" />
        <ModalBody className="bg-gray-400">
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">Profile</h3>
<div className="relative">
              {userData.profile ? (
                <img 
                  src={`http://localhost:3000/uploads/${userData.profile}`} 
                  alt="Profile" 
                  className="w-28 h-28 md:w-32 md:h-32 rounded-3xl object-cover shadow-2xl "
                />
              ) : (
                <div className="w-28 h-28 md:w-32 md:h-32 bg-gradient-to-br from-teal-400 to-teal-500 rounded-3xl flex items-center justify-center text-4xl md:text-5xl text-white shadow-2xl border-4 border-teal-200/50">
                  <FaUserCircle />
                </div>
              )}
              {/* {preview ? (
                <img 
                  src={preview} 
                  alt="Profile" 
                  className="w-28 h-28 md:w-32 md:h-32 rounded-3xl object-cover shadow-2xl "
                />
              ) : (
                <div className="w-28 h-28 md:w-32 md:h-32 bg-gradient-to-br from-teal-400 to-teal-500 rounded-3xl flex items-center justify-center text-4xl md:text-5xl text-white shadow-2xl border-4 border-teal-200/50">
                  <FaUserCircle />
                </div>
              )} */}
  
             
              <label htmlFor="imgfile" className="absolute -bottom-3  bg-teal-500 hover:bg-teal-600 p-3 rounded-2xl shadow-xl cursor-pointer transition-all duration-300 group-hover:scale-110 border-4 border-white">
                <FaCamera className="text-white w-5 h-5" />
              </label>
              <input 
                onChange={uploadFile} 
                hidden 
                id="imgfile" 
                type="file" 
               
              />
             
            </div>



              <div className="mb-2 block">
                <Label htmlFor="name">Name</Label>
              </div>
              <TextInput 
            value={userData.username || ""}
              onChange={(e)=>{setUserData({...userData,username:e.target.value})}}
                id="name"
                placeholder="name"
                required
              />
           
            <div>
              <div className="mb-2 block">
                <Label htmlFor="email">Your email</Label>
              </div>
              <TextInput
              value={userData.email || ""}
              onChange={(e)=>{setUserData({...userData,email:e.target.value})}}
                id="email"
                placeholder="name@company.com"
            
               
                required
              />
            </div>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="password"></Label>
              </div>
              <TextInput
             value={userData.password || ""}
              onChange={(e)=>{setUserData({...userData,password:e.target.value})}}
              placeholder="....."
              id="password"
              />
            </div>
           
            <div >
              <Button onClick={handleUpdate} type="button" className="px-4 py-1 bg-teal-700 text-gray-100 hover:bg-teal-800 hover:text-gray-50">Save</Button>
            </div>
            
          </div>
        </ModalBody>
      </Modal> 
    </div>
  )
}

export default EditProfile
