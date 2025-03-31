import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Logo = () => {
    const navigate = useNavigate()
  return (
    
      <div className="flex items-center justify-between py-4  font-medium    ">
        
      <img onClick={()=>navigate('/')} src={assets.logo}  className="w-32 h-32 max-sm:h-20 max-sm:w-20 cursor-pointer md:h-28 md:w-28 border-none" alt="Logo" /> 
    </div>
    
  )
}

export default Logo
