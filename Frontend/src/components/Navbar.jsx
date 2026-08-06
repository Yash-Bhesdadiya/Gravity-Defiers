import React, { useContext, useState } from "react";
import Logo from "./logo";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../context/appContext";
import { NavLink} from 'react-router-dom'

import { assets } from "../assets/assets";
import { toast } from "react-toastify";
import axios from "axios";


const Navbar = () => {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false);

  const {userData, backendUrl, setUserData, setIsLoggedIn} = useContext(AppContent)


  const logout = async () =>{
    try {
        axios.defaults.withCredentials = true
        const { data } = await axios.post(`${backendUrl}/api/auth/logout`)
        data.success && setIsLoggedIn (false)
        data.success && setUserData(false)
        data.success && setMenuOpen(false); 
        navigate('/')
    } catch (error) {
        toast.error(error.message)
    }
  }


  return (
    <div className="flex justify-between ">
      <Logo />
      {/* Mobile Menu Button */}
      <button onClick={() => setMenuOpen(true)} className="max-sm:px-[5vw]  md:px-[7vw] lg:px-[0vw] py-7 text-2xl text-cyan-100 focus:outline-none  ">
        &#9776;
      </button>

      {/* Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setMenuOpen(false)}></div>
      )}

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 w-64 h-full text-lg bg-white text-cyan-900 shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >


        
        <div className="p-4 text-lg font-bold flex justify-between items-center">


          <button onClick={() => setMenuOpen(false)} className="text-3xl ml-auto">
            &times;
          </button>
        </div>

        
        {userData ?  
        <div>  
         <div className="w-12 h-12 left-4 flex justify-center items-center rounded-full font-semibold bg-cyan-700 text-white relative group cursor-pointer">
         {userData.name[0].toUpperCase()}
                
       </div>
       <div className="absolute   flex-col left-4 bottom-3 z-10 bg-cyan-600 text-cyan-100  border  rounded-lg p-2 pointer-events-auto">
       <button onClick={logout} >
         Logout
       </button>
     </div>
     </div>
        
        :
        <button onClick={() =>navigate('/login')} className='flex ms-4  items-center gap-2 border font-semibold border-gray-500 rounded-full px-6 py-2 text-cyan-900 hover:bg-gray-100 transition-all'>Login <img src={assets.arrow_icon} alt="" /></button>
        }

        <div className="mt-4 ms-3">
          <NavLink  className="px-4 py-2 font-semibold  " to="/">
          <button onClick={() =>{ setMenuOpen(false);}}   className="flex"><img src={assets.home_icon} alt=""className='w-6 h-6 me-2' />Home</button>
          </NavLink>
          <NavLink className="px-4 py-2 font-semibold " to="/about">
          <button onClick={() =>{ setMenuOpen(false);}}   className="flex "><img src={assets.about_icon} alt=""className='w-6 h-6 me-2' />About Us</button>
          </NavLink>
          
          <NavLink className="px-4 py-2 font-semibold" to="/contact">
          <button onClick={() =>{ setMenuOpen(false);}}   className="flex"><img src={assets.phone_icon} alt=""className='w-6 h-6 me-2' />Contact</button>
          </NavLink>
        </div>

      </div>
      </div>
  );
};

export default Navbar;
