
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ForgetPassword from './pages/ForgetPassword';
import EmailVerify from './pages/EmailVerify';
import NewPassword from './pages/NewPassword';
import About from './pages/About';
import Contact from './pages/Contact';
import TourDetail from './pages/TourDetail';


const App = () => {
  return (
    <div className=''>
      <ToastContainer />
      <Routes>
        <Route  path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/forget-password' element={<ForgetPassword/>} />
        <Route path='/email-verify' element={<EmailVerify/>} />
        <Route path='/new-password' element={<NewPassword/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/tours/:id' element={<TourDetail />} />




       </Routes>      
    </div>
  )
}
    
export default App
