import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import Logo from "../components/logo";
import { AppContent } from "../context/appContext";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import BackButton from "../components/BackButton";

const Login = () => {
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login & Signup

  const {backendUrl, setIsLoggedIn,  getUserData} = useContext(AppContent)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')



  // const onSubmitHandler = async (e) =>{
  //   try {
  //     e.preventDefault();
  //     axios.defaults.withCredentials = true

  //     if (state === 'Sign Up'){
  //       await axios.post(backendUrl + 'api/auth/signup', {name, email, password}) 
  //       if (data.success){
  //         setIsloggedIn(true)
  //         navigate('/')
  //       }else{
  //         toast.error(data.message)
  //       }
  //     }else{
  //       await axios.post(backendUrl + 'api/auth/login', {email, password}) 
  //       if (data.success){
  //         setIsloggedIn(true)
  //         navigate('/')
  //       }else{
  //         toast.error(data.message)
  //       }

  //     }

  //   } catch (error) {
  //     toast.error(data.message) 

  //   }
  // }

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
        } else {
            toast.error(data.message || "Something went wrong!");
        }
    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message;
        toast.error(errorMessage);
        console.error("Error:", errorMessage);
    }
};




  return (
    <div  className="overscroll-none bg-[url('/src/assets/login-background.jpeg')]  bg-cover bg-center mt-3">
     <Logo />
     <BackButton />

      <div className="flex items-center justify-center h-screen  ">
      {/* <img src={assets.login_background}  className="max-w-xl" alt="Logo" /> */}

      <div className=" rounded-lg p-6 w-96 shadow-lg   text-cyan-100  bg-cyan-950 bg-opacity-70" >
        <h2 className="text-3xl text-center font-bold mb-10 text-cyan-500">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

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
              onChange={e => setPassword(e.target.value)}
              value={password}
                type="password"
                className="bg-transparent w-full outline-none  placeholder-slate-300"
                placeholder="Enter your password"
                required
              />
         </div>
         <button onClick={() =>navigate('/forget-password')} type="button" className="hover:underline  mb-4 text-sm text-cyan-200">
                Forgot Password?
              </button>


              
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
  );
};

export default Login;
