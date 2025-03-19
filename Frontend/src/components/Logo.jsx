import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Logo = () => {
    const navigate = useNavigate()
  return (
    
      <nav className="flex items-center justify-between my-4 px-4 font-medium bg-white  sm:px-[5vw] md:px-[7vw] lgm:px-[9vw] ">
        
      <img onClick={()=>navigate('/')} src={assets.logo}  className="w-32 h-32 border-none" alt="Logo" /> 
    </nav>
    
  )
}

export default Logo
