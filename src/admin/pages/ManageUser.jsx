import React, { useContext, useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import { getadminUsersAPI } from "../../services/allAPIs";
import { searchContext } from "../../contextShareAPI/ContextShare";
import EditUser from "../components/EditUser";

export default function ManageUser() {
  const [users, setUsers] = useState([]);

const [token,setToken]=useState("")
  const {searchKey, setSearchKey} = useContext(searchContext)
console.log(searchKey);


const getUsers=async()=>{
  console.log(token);
  const updatedToken=token.replace(/"/g,"")
   const reqHeader = {
      Authorization: `Bearer ${updatedToken}`,
    };
  console.log(updatedToken);
  
  
  try{
    const response=await getadminUsersAPI(reqHeader)
    console.log(response);
    setUsers(response?.data)
    
  }
  catch(err){
    console.log(err);
    

  }
}
  const handleStatus = (id) => {
    setUsers(prevuser =>
      prevuser.map(user =>
        user._id === id
          ? { ...user, status: user.status === "Active" ? "Deactivated" : "Active" }
          : user
      )
    );
  };


  
useEffect(()=>{
  setToken(sessionStorage.getItem('token'))
  if(token){
    getUsers()
  }
},[token])
  return (
    <div>
      <AdminHeader />

      <div className="min-h-screen bg-teal-50 p-8 max-w-full mx-auto mt-8">
        <h1 className="text-4xl font-bold mb-8 text-teal-900">Manage Users</h1>

  
        <div className="flex justify-between items-center mb-6">
          <input
            type="text"
            placeholder="Search users..."
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
            className="w-72 px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-400 outline-none"
          />
        </div>

 
        <div className="bg-white rounded-3xl shadow-lg p-6 overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-teal-700 text-white text-left">
                <th className="px-6 py-4 font-medium">User ID</th>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user._id}
                  className={`transition  hover:bg-blue-100/60 ${user.status === "Deactivated" ? "opacity-50" : ""}`}
                >
                  <td className="px-6 py-4 border-b">{user._id}</td>
                  <td className="px-6 py-4 border-b">{user.username}</td>
                  <td className="px-6 py-4 border-b">{user.email}</td>
                  <td className="px-6 py-4 border-b">{user.role}</td>

                 

                  <td className="px-6 py-4 border-b flex gap-3">
                 <EditUser user={user} setUsers={setUsers} userID={user._id} />


                    <button
                      onClick={() => handleStatus(user._id)}
                      className={`px-4 py-2 rounded-xl text-white shadow transition ${
                        user.status === "Active"
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                    >
                      {user.status === "Active" ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

     
        
      </div>
    </div>
  );
}
