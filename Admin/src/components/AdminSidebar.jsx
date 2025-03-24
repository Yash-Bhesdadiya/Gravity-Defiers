import React from 'react'
import { NavLink} from 'react-router-dom'
import { assets } from "../assets/assets";


const AdminSidebar = () => {

  return (
    <div className='w-[15%] bg-cyan-900 text-white min-h-screen ' >
      <div className='flex flex-col gap-4 pt-6 mx-2 text-[15px]'>


        <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/users" >
          <img src={assets.person_icon} className='h-5 w-5' alt="" />
          <p className='hidden md:block'>Users</p>
        </NavLink>

      </div>
    </div>
  )
}

export default AdminSidebar
