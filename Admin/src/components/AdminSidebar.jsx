import React from 'react'
import { NavLink} from 'react-router-dom'
import { Calendar, LayoutDashboard, Plus, Settings, TicketCheck } from "lucide-react"; // Install `lucide-react` for icons

import { assets } from "../assets/assets";


const AdminSidebar = () => {

  return (
    <div className=' min-w-fit  bg-cyan-900 text-white min-h-screen ' >
      <div className='flex flex-col gap-4 pt-6 mx-2 text-[15px]'>

      <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/dashboard" >
      <LayoutDashboard className='h-5 w-5' />
      <p className='hidden sm:block'>Dashboard</p>
        </NavLink>
        <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/bookings" >
          <TicketCheck className='h-5 w-5' />
          <p className='hidden sm:block'>Bookings</p>
        </NavLink>
        <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/add-tours" >
          <Plus className='h-5 w-5' />
          <p className='hidden sm:block'>Add Tours</p>
        </NavLink>
        <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/add-dates" >
          <Calendar className='h-5 w-5' />
          <p className='hidden sm:block'>Add Dates</p>
        </NavLink>
        <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/tours-settings" >
          <Settings className='h-4 w-4'  />
          <p className='hidden sm:block'>Tours Settings</p>
        </NavLink>
        <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/users" >
          <img src={assets.person_icon} className='h-4 w-4' alt="" />
          <p className='hidden sm:block'>Users</p>
        </NavLink>
        <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/contact" >
          <img src={assets.phone_icon} className='h-4 w-4' alt="" />
          <p className='hidden sm:block'>Contact</p>
        </NavLink>
        <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/about" >
          <img src={assets.about_icon} className='h-4 w-4' alt="" />
          <p className='hidden sm:block'>About</p>
        </NavLink>
        <NavLink className='flex items-center justify-center gap-3 border px-3 py-2 border-cyan-100 rounded-lg '  to="/footer" >
          <img src={assets.about_icon} className='h-4 w-4' alt="" />
          <p className='hidden sm:block'>Footer</p>
        </NavLink>

      </div>
    </div>
  )
}

export default AdminSidebar
