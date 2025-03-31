import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className='overscroll-none'>
           <div className='bg-cyan-800  lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]'>
         <Navbar />
         </div>

         <Footer/>

    </div> 
  )
}

export default Home
