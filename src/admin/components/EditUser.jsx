import React, { useEffect, useState } from 'react'
import { Button, Checkbox, Label, Modal, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import { updateAdminUsersAPI } from '../../services/allAPIs';
function EditUser({user,setUsers,userID}) {
    console.log(user);
    const [token,setToken]=useState('')
    const [editedUser, setEditedUser] = useState(user);
         const [openModal, setOpenModal] = useState(false);
          
     function onCloseModal() {
        setOpenModal(false);
     
      }
const editUsers=async(id)=>{
const updatedToken = token.replace(/"/g, "");
    const reqHeader = { Authorization: `Bearer ${updatedToken}` };
   try{
     const response=await updateAdminUsersAPI(id,editedUser,reqHeader)
    setUsers((user) =>
      user.map((u) => (u._id === id ? response.data.updateUser : u)))
    alert("USER updated")
    // console.log(response?.data);
     setOpenModal(false);
    
   }
   catch(err){
    console.log(err);
    
   }
}
useEffect(()=>{
setToken(sessionStorage.getItem('token'))
},[])
  return (
    <>
      <button
  onClick={() => setOpenModal(true)} 
  className="px-4 py-2 rounded-xl bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
>
  Edit
</button>

         
               <Modal show={openModal} size="md" onClose={onCloseModal} popup>
                  <ModalHeader />
                  <ModalBody>
            <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-xl">
              <h2 className="text-2xl font-bold mb-4 text-blue-800">Edit User</h2>

              <div className="flex flex-col gap-4">
                <input
                  className="px-4 py-3 rounded-lg border"
                  value={editedUser.username}
                  onChange={(e) => setEditedUser({ ...editedUser, username: e.target.value })}
                />
                <input
                  className="px-4 py-3 rounded-lg border"
                  value={editedUser.email}
                  onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                />
                
              </div>

              <div className="flex justify-end mt-6 gap-3">
                <button
                  
                  className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>

                <button
                type='button'
                onClick={()=>editUsers(userID)}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </div>
             
            </div>
            
          </ModalBody>
                  </Modal> 
        
    </>
  )
}

export default EditUser
