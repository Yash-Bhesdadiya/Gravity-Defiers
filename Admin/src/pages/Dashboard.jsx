import React from 'react'
import AdminNavbar from '../components/AdminNavbar'
import AdminSidebar from '../components/AdminSidebar'

const Dashboard = () => {
  return (
    <div className='flex flex-col min-h-screen overflow-x-hidden'>
        <AdminNavbar/>
        <div className='flex'>
        <AdminSidebar/>
        <div className='p-4 w-full'>

        </div>
        </div>
    </div>
  )
}

export default Dashboard
