import React, { useEffect, useState } from 'react';
import { FaUserCircle, FaCamera, FaEdit, FaSave, FaGlobe } from 'react-icons/fa';
import { getAdminDetailsAPI, updateAdminAPI } from '../../services/allAPIs';

function AdminPro() {
  const [editing, setEditing] = useState(false);
  const [adminData, setAdminData] = useState({});
  const [preview,setPreview]=useState('')
  const[token,setToken]=useState('')
  const updatedToken = token.replace(/"/g, "");
    const reqHeader = { Authorization: `Bearer ${updatedToken}` };
const getAdminDetails=async()=>{
try{
const response=await getAdminDetailsAPI(reqHeader)
console.log(response.data);
setAdminData(response.data[0])
// const url=URL.createObjectURL(adminData.profile)
//   console.log(url);

// setAdminData({...adminData,profile:url})
}
catch (err) {
      console.log(err);
    }
}
const updateAdmin=async()=>{
  const updatedToken=token.replace(/"/g,"")
const reqHeader={Authorization:`Bearer ${updatedToken}`}
const reqBody= new FormData()
for(let key in adminData)
{
reqBody.append(key,adminData[key])
}
try{
const response=await updateAdminAPI(reqBody,reqHeader)
console.log(response);
if(response.status==200){
  alert(response.data.message)
}
else{
  alert(response.message)
}

}
catch(err){
  console.log(err);
  
}
  }
const uploadFile=async(e)=>{
  setAdminData({...adminData,profile:e.target.files[0]})
  console.log(adminData.profile);
 
  const url=URL.createObjectURL(e.target.files[0])
  console.log(url);
setPreview(url)
setAdminData({...adminData,profile:url})
  
}
  const handleEditToggle = () => {
    setEditing(!editing);
  };


 useEffect(() => {
   setToken(sessionStorage.getItem('token'))
  if(token)getAdminDetails()
  }, [token]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-teal-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
     
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-teal-800 bg-clip-text text-transparent mb-4">
            Admin Profile
          </h1>
          <p className="text-teal-700 font-medium">Manage your account settings</p>
        </div>

       
        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl border border-teal-100 p-8 md:p-12">
        
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10">
            <div className="relative group">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-gradient-to-br from-teal-500 to-teal-600 shadow-2xl flex items-center justify-center text-5xl md:text-6xl text-white font-bold border-4 border-white/50">
              <img src={`http://localhost:3000/uploads/${adminData.profile}`} alt="" />
              {/* <img src={adminData.profile} alt="" /> */}
                {preview?<img src={preview} alt="" />:<FaUserCircle />}
              </div>
              <label 
                htmlFor="profile-pic" 
                className="absolute -bottom-2 -right-2 bg-teal-500 hover:bg-teal-600 p-3 rounded-2xl shadow-lg cursor-pointer transition-all duration-300 group-hover:scale-110 border-4 border-white"
              >
                <FaCamera className="text-white" />
              </label>
              <input onChange={(e)=>uploadFile(e)} id="profile-pic" type="file" className="hidden" />
            </div>
            
         
            <div className="flex-1 text-center md:text-left">
              <button
                onClick={handleEditToggle}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 mb-4"
              >
                {editing ? (
                  <>
                    <button onClick={updateAdmin}><FaSave /> Save Changes</button>
                  </>
                ) : (
                  <>
                    <FaEdit /> Edit Profile
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-8">
         
            <div className="group">
              <label className="block text-teal-800 font-bold text-lg mb-3 flex items-center gap-2">
                
                Full Name
              </label>
              {editing ? (
                <input
                  type="text"
                  value={adminData.username}
                  onChange={(e) => setAdminData({...adminData, username: e.target.value})}
                  className="w-full px-6 py-4 bg-white/50 border-2 border-teal-200 rounded-2xl text-xl font-semibold text-teal-900 placeholder-teal-400 focus:border-teal-400 focus:outline-none focus:ring-4 focus:ring-teal-100 transition-all duration-300 shadow-sm"
                  placeholder="Enter your name"
                />
              ) : (
                <div className="text-2xl font-bold text-teal-900 bg-gradient-to-r from-teal-600/20 to-teal-500/20 px-6 py-4 rounded-2xl border-2 border-teal-200/50 backdrop-blur-sm shadow-md">
                  {adminData.username}
                </div>
              )}
            </div>

            <div className="group">
              <label className="block text-teal-800 font-bold text-lg mb-3 flex items-center gap-2">
                Email Address
              </label>
              <div className='flex items-center justify-between p-6 bg-white/50 border-2 rounded-2xl shadow-sm  border-teal-300 focus-within:border-teal-400 focus-within:ring-4 focus-within:ring-teal-100'>
                {editing ? (
                  <input
                    type="email"
                    value={adminData.email}
                    onChange={(e) => setAdminData({...adminData, email: e.target.value})}
                    className="flex-1 bg-transparent outline-none text-lg font-semibold text-teal-900 placeholder-teal-400 px-2"
                    placeholder="Enter your email"
                  />
                ) : (
                  
                    <span className="text-lg font-semibold text-teal-900 flex-1">{adminData.email}</span>
                    
                 
                )}
              </div>
            </div>
             <div className="group">
              <label className="block text-teal-800 font-bold text-lg mb-3 flex items-center gap-2">
                Password
              </label>
              <div className='flex items-center justify-between p-6 bg-white/50 border-2 rounded-2xl shadow-sm  border-teal-300 focus-within:border-teal-400 focus-within:ring-4 focus-within:ring-teal-100'>
                {editing ? (
                  <input
                    type="password"
                    value={adminData.password}
                    onChange={(e) => setAdminData({...adminData, password: e.target.value})}
                    className="flex-1 bg-transparent outline-none text-lg font-semibold text-teal-900 placeholder-teal-400 px-2"
                    placeholder="Enter your email"
                  />
                ) : (
                  <>
                    <span className="text-lg font-semibold text-teal-900 flex-1">{adminData.password}</span>
                   
                  </>
                )}
              </div>
            </div>

         
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPro;
