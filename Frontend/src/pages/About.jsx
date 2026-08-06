import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { AppContent } from '../context/appContext';
import axios from 'axios';
import Footer from '../components/Footer';

const About = () => {
    const { backendUrl } = useContext(AppContent);

    const [aboutUs, setAboutUs] = useState({ vision: "", mission: "", objective: "" });
    const API_URL = `${backendUrl}/about`;


    const fetchAboutUs = async () => {
        try {
          const res = await axios.get(API_URL);
          setAboutUs(res.data || { vision: "", mission: "", objective: "" });
        } catch (err) {
          console.error("Error fetching About Us:", err);
        } 
      };

    useEffect(() => {
      fetchAboutUs();
    }, []);
  return (
    <div className='overscroll-none '>
      <div className='bg-cyan-800  lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]'>
         <Navbar />
         <h1 className='text-3xl max-sm:text-2xl max-sm:py-3 py-6 font-bold text-cyan-100 mb-10'>About Us</h1>
      </div>
         <div className='py-6 lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]'>
      <div className="mb-6">
        <h2 className="text-xl text-cyan-800 font-semibold mb-2">Vision</h2>
        <p className="text-gray-600 whitespace-pre-wrap break-words text-justify">{aboutUs.vision}</p>
      </div>
      <div className="mb-6">
        <h2 className="text-xl  text-cyan-800 font-semibold mb-2">Mission</h2>
        <p className="text-gray-600 whitespace-pre-wrap break-words text-justify">{aboutUs.mission}</p>
      </div>
      <div className="mb-6">
        <h2 className="text-xl  text-cyan-800 font-semibold mb-2">Objective</h2>
        <p className="text-gray-600 whitespace-pre-wrap break-words text-justify">{aboutUs.objective}</p>
      </div>
      </div> 

      <div className='bg-cyan-950   lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]'>
      <Footer/>

         </div>





      
    </div>
  )
}

export default About
