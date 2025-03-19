import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const BackButton = () => {
    const navigate = useNavigate();
  return (
            <button onClick={() =>navigate('/')} className='flex sm:ms-10 md:ms-16 lg:ms-28 mt-10 items-center gap-1 font-semibold bg-opacity-50 bg-cyan-950 rounded-full px-3 py-2 text-white hover:bg-cyan-900 transition-all '><img src={assets.arrow_back} alt=""className='w-6 h-6' />Back</button>
    
  )
}

export default BackButton
