import React, { useContext, useState } from 'react'
import { assets } from "../assets/assets";
import Logo from "../components/logo";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AppContent } from '../context/appContext';
import Footer from '../components/Footer';



const ForgetPassword = () => {
    const {backendUrl} = useContext(AppContent)
  
      const [email, setEmail] = useState('')
    
    const navigate = useNavigate();


    const onSubmitHandler = async (e) => {
      e.preventDefault();
      axios.defaults.withCredentials = true;
      try {
        const {data} = await axios.post(`${backendUrl}/password-reset/generate-otp`, { email });
        navigate('/email-verify');

       

        
      } catch (error) {
        toast.error(error.message)

      }
    }  




  return (
    <div  className="overscroll-none ">
<div className='bg-cyan-800  lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]'>
         <Logo />
         </div>
         
         


     <div className="bg-[url('/src/assets/login-background.jpeg')] pt-10  bg-cover bg-center shadow-[inset_0_4px_100px_rgba(0,0,0,0.9)]">
     {/* <img src={assets.login_background}  className="max-w-xl" alt="Logo" /> */}
     <div className="flex items-center  justify-center h-screen  ">

     <div className=" rounded-lg p-6 w-96 shadow-lg   text-cyan-100  bg-cyan-950 bg-opacity-70" >

      <div className="flex items-center justify-between h-16"> 
        <button onClick={() => navigate('/login')} className="">
          <img src={assets.arrow_back} alt="" className="w-6 h-6" />
        </button>
      
        {/* Center the text vertically */}
        <h2 className="text-3xl text-center font-bold mb-2 text-cyan-500 flex-grow flex justify-center">
        Forget Password?
       </h2>
      
        {/* Empty div for spacing */}
        <div className="w-6"></div> 
      </div>
       
       <p className='text-sm text-center text-cyan-200 mb-6'>Enter your registered email address</p>


       <form onSubmit={onSubmitHandler}>
         

       <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-cyan-950 bg-opacity-70'>
               <img src={assets.mail_icon} alt="" />
             <input
             value={email}
               type="email"
               className="bg-transparent outline-none w-full placeholder-slate-300"
               placeholder="Enter your email"
               onChange={(e)=> setEmail(e.target.value)}
               required
             />
       </div>
       
        


             
         <button
           type="submit"
           className="w-full bg-cyan-600 rounded-full text-white py-2 mb-4  hover:bg-cyan-700 transition duration-200"
         > Send OTP
         </button>

       </form>
       </div>
     </div>
   </div>
   <Footer/>
   </div>
  )
}

export default ForgetPassword
