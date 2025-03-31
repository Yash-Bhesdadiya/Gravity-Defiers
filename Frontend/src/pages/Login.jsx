import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import Logo from "../components/logo";
import { AppContent } from "../context/appContext";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react"; // Install `lucide-react` for icons
import Footer from "../components/Footer";


const Login = () => {
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login & Signup

  const {backendUrl, setIsLoggedIn,  getUserData} = useContext(AppContent)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false);
  
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    axios.defaults.withCredentials = true;

    try {
        let response;
        if (isLogin) {
            response = await axios.post(`${backendUrl}/api/auth/login`, { email, password });
        } else {
            response = await axios.post(`${backendUrl}/api/auth/signup`, { name, email, password });
        }

        const data = response.data;

        if (isLogin ? data?.success : response.status === 201) {
            console.log(isLogin ? "Login successful" : "Signup successful");
            setIsLoggedIn(true);
            getUserData();  
              navigate('/');
                  
        }
        else {
            toast.error(data.message || "Something went wrong!");
        }
    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message;
        toast.error(errorMessage);
        console.error("Error:", errorMessage);
    }
};



 
  return (
    <div  className="overscroll-none">
     <div className='bg-cyan-800  lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]'>
         <Logo />
         </div>
      <div className="bg-[url('/src/assets/login-background.jpeg')] pt-10  bg-cover bg-center shadow-[inset_0_4px_100px_rgba(0,0,0,0.9)]">

      <div className="flex items-center  justify-center h-screen  ">
      {/* <img src={assets.login_background}  className="max-w-xl" alt="Logo" /> */}

      <div className=" rounded-lg p-6 w-96 shadow-lg   text-cyan-100  bg-cyan-950 bg-opacity-70" >
      <div className="flex items-center mb-4 justify-between h-16"> 
  <button onClick={() => navigate('/')} className="">
    <img src={assets.arrow_back} alt="" className="w-6 h-6" />
  </button>

  {/* Center the text vertically */}
  <h2 className="text-3xl font-bold text-cyan-500 flex-grow flex justify-center">
    {isLogin ? "Login" : "Sign Up"}
  </h2>

  {/* Empty div for spacing */}
  <div className="w-6"></div> 
</div>

        <form onSubmit={onSubmitHandler}>
          {!isLogin && (
            <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full  bg-cyan-950 bg-opacity-70'>
                <img src={assets.person_icon}  alt="" />
              <input
               onChange={e => setName(e.target.value)}
               value={name}
                type="text"
                className="bg-transparent w-full outline-none placeholder-slate-300 "
                placeholder="Enter your username"
                required
              />
            </div>
          )}

        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-cyan-950 bg-opacity-70'>
                <img src={assets.mail_icon} alt="" />
              <input
             onChange={e => setEmail(e.target.value)}
             value={email}
                type="email"
                className="bg-transparent outline-none w-full placeholder-slate-300"
                placeholder="Enter your email"
                required
              />
        </div>
        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-cyan-950 bg-opacity-70'>
                <img src={assets.lock_icon}  alt="" />
                <input
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        type={showPassword ? "text" : "password"}
        className="bg-transparent w-full outline-none placeholder-slate-300"
        placeholder="Enter your password"
        required
      />
               <button type="button" onClick={() => setShowPassword(!showPassword)}>
        {showPassword ? (
          <EyeOff className="text-cyan-100 w-5 h-5" />
        ) : (
          <Eye className="text-cyan-100 w-5 h-5" />
        )}
      </button>
         </div>
         <button onClick={() =>navigate('/forget-password')} type="button" className="hover:underline  mb-4 text-sm text-cyan-200">
                Forgot Password?
              </button>

              {!isLogin && (
           <div className="mb-4 flex items-center gap-3 text-sm">
           <input
             type="checkbox"
             id="terms"
             className="w-4 h-4 border-2  accent-cyan-600 border-gray-400 rounded cursor-pointer text-cyan-600 focus:ring-cyan-500"
             required
           />
           <label htmlFor="terms" className="cursor-pointer text-cyan-200">
             I Accept <span className="text-cyan-400">Terms & Conditions</span>
           </label>
         </div>
         
         
         
         
         
          )}
              
          <button
            type="submit"
            className="w-full bg-cyan-600 rounded-full text-white py-2 mb-4  hover:bg-cyan-700 transition duration-200"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>

          {isLogin ? (
            <div className="flex justify-between flex-col text-sm text-cyan-200  mb-4">
              
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className="hover:underline"
              >
                Don't have an account? Sign Up
              </button>
            </div>
          ) : (
            <div className="text-sm text-cyan-200  mb-4 text-center ">
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                className="hover:underline"
              >
                Already have an account? Login
              </button>
            </div>
          )}

        </form>
      </div>
    </div>
    </div>
    <Footer/>
    </div>
  );
};

export default Login;
