import React, { useContext, useEffect, useState } from 'react'
import AdminNavbar from '../components/AdminNavbar'
import AdminSidebar from '../components/AdminSidebar'
import { AppContent } from '../context/AppContext';
import { assets } from "../assets/assets";
import axios from 'axios';

const About = () => {

          const { backendUrl } = useContext(AppContent);
    

    const [aboutUs, setAboutUs] = useState({ vision: "", mission: "", objective: "" });
  const [form, setForm] = useState({ vision: "", mission: "", objective: "" });

  const API_URL = `${backendUrl}/about`;

  

  const fetchAboutUs = async () => {
    try {
      const res = await axios.get(API_URL);
      setAboutUs(res.data || { vision: "", mission: "", objective: "" });
      setForm(res.data || { vision: "", mission: "", objective: "" });
    } catch (err) {
      console.error("Error fetching About Us:", err);
    }
  };

  useEffect(() => {
    fetchAboutUs();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(API_URL, form);
      fetchAboutUs();
    } catch (err) {
      console.error("Error updating About Us:", err);
    }
  };


  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <AdminNavbar />
      <div className="flex flex-grow">
        <AdminSidebar />


        <div className="p-6 justify-between flex flex-col  gap-10 w-full">

      

<div>
      <div className="mb-6">
        <h2 className="text-xl  text-cyan-800 font-semibold mb-2 ">Vision</h2>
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
 

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full min-w-xl max-h-fit  mb-6 ">
      <h1 className="text-3xl max-sm:text-xl md:text-2xl lg:text-3xl font-bold mb-6">About Us</h1>
 
        <textarea name="vision" rows="10" value={form.vision} onChange={handleChange} placeholder="Vision" className="p-2 border" required />
        <textarea name="mission" rows="10" value={form.mission} onChange={handleChange} placeholder="Mission" className="p-2 border" required />
        <textarea name="objective" rows="10" value={form.objective} onChange={handleChange} placeholder="Objective" className="p-2 border" required />

        <button type="submit" className=" bg-cyan-600 hover:bg-cyan-700 text-white p-2 rounded-md">
          Update About
        </button>
      </form>
      
    </div>


        </div>
    </div>
  )
}

export default About
