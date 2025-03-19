import React, { useContext, useState } from 'react'
import { assets } from "../assets/assets";
import Logo from "../components/logo";
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../context/appContext';
import axios from 'axios';

const NewPassword = () => {
    const {backendUrl} = useContext(AppContent)
        const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState('')


  const onSubmitHandler = async (e) => {
    e.preventDefault();
    axios.defaults.withCredentials = true;
    try {
      const {data} = await axios.post(`${backendUrl}/password-reset/reset-password`, { newPassword });
      navigate('/login');

     

      
    } catch (error) {
      toast.error(error.message)

    }
  }
        
    
  return (
    <div  className="overscroll-none bg-[url('/src/assets/login-background.jpeg')]  bg-cover bg-center mt-3">
    <Logo />
        <button onClick={() =>navigate('/login')} className='flex sm:ms-10 md:ms-16 lg:ms-28 mt-10 items-center gap-1 font-semibold bg-opacity-50 bg-cyan-950 rounded-full px-3 py-2 text-white hover:bg-cyan-900 transition-all '><img src={assets.arrow_back} alt=""className='w-6 h-6' />Back</button>
    


     <div className="flex items-center justify-center h-screen  ">
     {/* <img src={assets.login_background}  className="max-w-xl" alt="Logo" /> */}

     <div className=" rounded-lg p-6 w-96 shadow-lg   text-cyan-100  bg-cyan-950 bg-opacity-70" >
       <h2 className="text-3xl text-center font-bold mb-4 text-cyan-500">
        Create New Password
       </h2>
       {/* <p className='text-sm text-center text-cyan-200 mb-6'>Enter your registered email address</p> */}


       <form onSubmit={onSubmitHandler}>
         
<div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-cyan-950 bg-opacity-70'>
                <img src={assets.lock_icon}  alt="" />
              <input
              onChange={e => setNewPassword(e.target.value)}
              value={newPassword}
                type="password"
                className="bg-transparent w-full outline-none  placeholder-slate-300"
                placeholder="Create your new password"
                required
              />
         </div>
       
        


             
         <button
           type="submit"
           className="w-full bg-cyan-600 rounded-full text-white py-2 mb-4  hover:bg-cyan-700 transition duration-200"
         > Save
         </button>

       </form>
     </div>
   </div>
   </div>
  )
}

export default NewPassword
