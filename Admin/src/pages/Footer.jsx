import React, { useContext, useEffect, useState } from 'react'
import AdminSidebar from '../components/AdminSidebar'
import AdminNavbar from '../components/AdminNavbar'
import { AppContent } from '../context/AppContext';
import { assets } from "../assets/assets";

import axios from 'axios';

const Footer = () => {
        const { backendUrl } = useContext(AppContent);

        const [footer, setFooter] = useState({tagline: "", companyEmail: "" , facebook: "", instagram: "", x: "", youtube:"" });
        const [formFooter, setFormFooter] = useState({tagline: "", companyEmail: "" , facebook: "", instagram: "", x: "" , youtube:"" });
 const [contacts, setContacts] = useState([]);
    const [form, setForm] = useState({ officeName: "", officeAddress: "", contactNo: "", officeLocation:"" });
        const API_URL = `${backendUrl}/footer`;
 

//Footer


        const fetchFooter = async () => {
            try {
              const res = await axios.get(API_URL);
              setFooter(res.data || { facebook: "", instagram: "", x: "", youtube:"" });
              setFormFooter(res.data || { facebook: "", instagram: "", x: "", youtube:"" });
            } catch (err) {
              console.error("Error fetching Footer:", err);
            }
          };
          useEffect(() => {
            fetchFooter();
            }, []);

            const handleChangeFooter = (e) => {
                setFormFooter({ ...formFooter, [e.target.name]: e.target.value });
              };

              const handleSubmitFooter = async (e) => {
                e.preventDefault();
                try {
                  await axios.put(API_URL, formFooter);
                  fetchFooter();
                } catch (err) {
                  console.error("Error updating Footer:", err);
                }
              };  

 
    
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <AdminNavbar />
      <div className="flex flex-grow">
        <AdminSidebar />


        <div className="p-6 justify-evenly lg:flex  gap-10  w-full">
    <div className='flex flex-grow flex-col'>
        <form onSubmit={handleSubmitFooter} className="flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full max-w-xl max-h-fit  mb-6">
      <h1 className="text-3xl max-sm:text-xl md:text-2xl lg:text-3xl font-bold mb-6">Add Footer</h1>
 <input
                type="url"
                name="facebook"
                value={formFooter.facebook}
                onChange={handleChangeFooter}
                placeholder="Facebook Link"
                className="input-field border border-cyan-900 p-2"
              />


<input
                type="url"
                name="instagram"
                value={formFooter.instagram}
                onChange={handleChangeFooter}
                placeholder="Instgram Link"
                className="input-field border border-cyan-900 p-2"
              />


<input
                type="url"
                name="x"
                value={formFooter.x}
                onChange={handleChangeFooter}
                placeholder="X Link"
                className="input-field border border-cyan-900 p-2"
              />


<input
                type="url"
                name="youtube"
                value={formFooter.youtube}
                onChange={handleChangeFooter}
                placeholder="Youtube Link"
                className="input-field border border-cyan-900 p-2"
              />

<textarea name="tagline" rows="4" value={formFooter.tagline} onChange={handleChangeFooter} placeholder="Tagline" className="p-2 border" required />

<input name="companyEmail" rows="4" value={formFooter.companyEmail} onChange={handleChangeFooter} placeholder="Company Email" className="p-2 border" required />

        <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4">Update</button>
      </form>




      


      
      </div>

      <div className="w-full flex flex-col gap-3 mt-5 max-w-xl">

      <div key={footer.id} className="bg-cyan-800 p-4  mb-2 rounded-lg shadow flex flex-col gap-3  items-start">
      <h2 className="text-xl  text-cyan-400 font-semibold mb-2 ">Social Links</h2>

  <a href={footer.facebook} target="_blank" rel="noopener noreferrer" className="text-cyan-100 flex gap-5 items-center ">
    <img src={assets.facebook} className='h-4 w-4' alt="" />View Facebook Account 
  </a>
  <a href={footer.instagram} target="_blank" rel="noopener noreferrer" className="text-cyan-100 flex gap-5 items-center ">
    <img src={assets.instagram} className='h-4 w-4' alt="" />View Instagram Account 
  </a>
  <a href={footer.x} target="_blank" rel="noopener noreferrer" className="text-cyan-100 flex  gap-5 items-center ">
    <img src={assets.x} className='h-4 w-4' alt="" />View X Account 
  </a>
  <a href={footer.youtube} target="_blank" rel="noopener noreferrer" className="text-cyan-100 flex gap-5 items-center ">
    <img src={assets.youtube} className='h-4 w-4' alt="" />View Youtube Account 
  </a>

    </div>

    <div className="bg-cyan-100 p-4  mb-2 rounded-lg shadow flex flex-col gap-3  items-start">
    <h2 className="text-xl  text-cyan-800 font-semibold mb-2 ">Tagline</h2>
    <p className="text-gray-600 whitespace-pre-wrap break-words text-justify">{footer.tagline}</p>

    <h2 className="text-xl  text-cyan-800 font-semibold mb-2 ">Company Email</h2>
        <p className="text-gray-600 whitespace-pre-wrap break-words text-justify">{footer.companyEmail}</p>
    </div>
</div>


        </div>



        </div>
    </div>
  )
}

export default Footer
