import React from "react";
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { googleLoginUserAPI, loginUserAPI, registerUserAPI } from "../services/allAPIs";
import { useState } from "react";
  import { ToastContainer, toast } from 'react-toastify';
  import { GoogleLogin } from '@react-oauth/google';
  import {jwtDecode} from 'jwt-decode'
  import { useNavigate } from 'react-router-dom';
function Auth({register}) {
   const navigate = useNavigate();
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: ""
  });
console.log(userData);

  const handleUser = async () => {
    if (register) {
      if (!userData.username || !userData.email || !userData.password) {
       toast.warn("please fill the form",{
    position: "top-center",
autoClose: 5000,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",

          });
        
      }
      try {
        const response = await registerUserAPI(userData);
        if (response.status === 200) {
          toast.success("Registration Successfull",{
  position: "top-center",
autoClose: 5000,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",

          });
         
          setUserData({'username': "",
    'email': "",
    'password': ""})
          setTimeout(()=>{
navigate('/login')
          },2000)
          
        } else {
          toast.error("Registration failed",{
    position: "top-center",
autoClose: 5000,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",

          });
        }
      } catch (err) {
        console.log(err);
       toast.error("Registration failed",{
    position: "top-center",
autoClose: 5000,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",

          });
      }
    } 
    else {
      try {
        const response = await loginUserAPI(userData);
        console.log(response);
        
        if (response.status === 200) {
           toast.success("Login Successfull",{
   position: "top-center",
autoClose: 5000,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",


          });
sessionStorage.setItem('userDetails',JSON.stringify(response.data.user))
     sessionStorage.setItem('token',JSON.stringify(response.data.token))


          if(response.data.user.role=="vehicleAdmin"){
            setTimeout(() => {
           navigate('/admin/dashboard'); 
          }, 2000);
          }
          else{
            setTimeout(() => {
           navigate('/'); 
          }, 2000);
          }
          

          
        } else {
           toast.error("Invalid User Details",{
    position: "top-center",
autoClose: 5000,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",

          });
        }
      } catch (err) {
        console.log(err);
         toast.error("Something Went Wrong",{
    position: "top-center",
autoClose: 5000,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",

          });
      }
    }
  };
const handlegooglelogin=async(credentialResponse)=>{
  console.log("Google Login",credentialResponse);
  const decode=jwtDecode(credentialResponse.credential)
  console.log(decode);
  const response=await googleLoginUserAPI({email:decode.email,password:"googlepassword",username:decode.name,profile:decode.picture})
  
  console.log(response);
  if(response.status==200){
    sessionStorage.setItem('userDetails',JSON.stringify(response.data.user))
     sessionStorage.setItem('token',JSON.stringify(response.data.token))
     toast.success("Login Successfull",{
   position: "top-center",
autoClose: 5000,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",


          });
          setTimeout(() => {
           navigate('/'); 
          }, 2000);
  }
}
  return (
    <div className="min-h-screen flex items-center justify-center  p-4">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 rounded-3xl shadow-2xl bg-white overflow-hidden">
    
<div className="hidden md:flex flex-col items-center justify-center p-10 text-white bg-[url('https://img.freepik.com/premium-photo/college-campus-concept-illustration_839035-1241844.jpg')] bg-cover bg-center">
          <h2 className="text-4xl font-extrabold mb-4">Welcome!</h2>
          <p className="text-lg text-center opacity-90 max-w-xs">
            Join us and explore the best rentals around your campus.
          </p>
        </div>

        <form className="flex flex-col gap-6 px-10 py-8 w-full">
          <div className="flex flex-col items-center">
            <img
              src='http://2.bp.blogspot.com/-BVgTOe82aaI/VZln4Ny-LPI/AAAAAAAAA6Y/hKchnruxKtg/s1600/2000px-User_icon_2.svg.png'
              alt="User avatar"
              className="w-20 h-20 rounded-full shadow mb-3"
            />
            <h1 className="font-extrabold text-3xl text-blue-900">{register?"Register":"Login"}</h1>
            <p className="text-gray-600 text-center text-sm mt-1">
              Create your account to start exploring campus rentals!
            </p>
          </div>
{register?<div className="grid gap-3">
            
            <div>
              <Label htmlFor="username" className="text-blue-900 font-semibold" />
              <TextInput onChange={e=>setUserData({...userData,username:e.target.value})}
              id="username" type="text" placeholder="Username" required shadow  className="placeholder-gray-700"
                style={{backgroundColor:"white",color:"black"}}/>
            </div>

            <div>
              <Label htmlFor="email" className="text-blue-900 font-semibold" />
              <TextInput onChange={e=>setUserData({...userData, email:e.target.value})}
              id="email" type="email" placeholder="name@gmail.com" required shadow  className="placeholder-gray-700"
                style={{backgroundColor:"white",color:"black"}} />
            </div>

            <div>
              <Label htmlFor="password" className="text-gray-800" />
              <TextInput
                id="password"
                type="password"
                sizing="lg"
                placeholder="Enter your password"
                required shadow 
                onChange={e => setUserData({ ...userData, password: e.target.value })}
                className="placeholder-gray-700"
                style={{backgroundColor:"white",color:"black"}}
              />
            </div>
            
          </div>
          :<div className="grid gap-3">

            <div>
              <Label htmlFor="email" className="text-blue-900 font-semibold" />
              <TextInput onChange={e=>setUserData({...userData, email:e.target.value})}
              id="email" type="email" placeholder="name@gmail.com" required shadow  className="placeholder-gray-700"style={{backgroundColor:"white" ,color:"black"}} />
            </div>

            <div>
              <Label htmlFor="password" value="Password" className="text-gray-800" />
              <TextInput
                id="password"
                type="password"
                sizing="lg"
                placeholder="Enter your password"
                className="text-gray-900 placeholder-gray-700"
                required shadow 
                onChange={e => setUserData({ ...userData, password: e.target.value })}
                style={{backgroundColor:"white",color:"black"}}
              />
            </div>
         <GoogleLogin
  onSuccess={(credentialResponse) => {
    handlegooglelogin(credentialResponse);
  }}
  onError={() => {
    console.log("Login Failed");
  }}
/>

          </div>
          }
         

        

          <Button onClick={handleUser}
           type="button"  className="bg-gradient-to-r from-teal-500 to-blue-600 text-white w-full text-lg font-bold py-2">
            {register?"Register":"Login"}
          </Button>

{register ? (
                <span className="text-center text-gray-600 text-sm">
                  Already have an account?{' '}
                  <a href="/login" className="text-teal-600 font-semibold hover:underline">
                    Log in
                  </a>
                </span>
              ) : (
                <span className="text-center text-gray-600 text-sm">
                  Create an account?{' '}
                  <a href="/register" className="text-teal-600 font-semibold hover:underline">
                    Register now
                  </a>
                </span>
              )}

        </form>
      </div>
      <ToastContainer />
    </div>
  );
}
export default Auth
