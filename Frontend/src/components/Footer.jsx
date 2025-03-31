import React, { useContext, useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './logo';
import { MoveUpRight } from "lucide-react"; // Install `lucide-react` for icons


import { assets } from '../assets/assets';
import { AppContent } from "../context/appContext";
import axios from 'axios';

const Footer = () => {
  const { backendUrl } = useContext(AppContent);
  const [headOffice, setHeadOffice] = useState({ HeadOfficeName: "", HeadOfficeAddress: "", headOfficeContactNo: "", HeadOfficeLocation:""  });
  const [footer, setFooter] = useState({ tagline: "", companyEmail: "", facebook: "", instagram: "", x: "", youtube: "" });

  const API_URL_FOOTER = `${backendUrl}/footer`;
  const API_URL_HEADOFFICE = `${backendUrl}/contacts/head-office`;


  useEffect(() => {
    const fetchFooter = async () => {
      try {
        const res = await axios.get(API_URL_FOOTER);
        setFooter(res.data || { facebook: "", instagram: "", x: "", youtube: "" });
      } catch (err) {
        console.error("Error fetching Footer:", err);
      }
    };

   

    const fetchHeadOffice = async () => {
      try {
        const res = await axios.get(API_URL_HEADOFFICE);
        setHeadOffice(res.data || { headOfficeName: "", headOfficeAddress: "", headOfficeContactNo: "", headOfficeLocation:"" });
      } catch (err) {
        console.error("Error fetching Head Office:", err);
      }
    };

    fetchFooter();
    fetchHeadOffice();
  }, []);

  return (
    <div className="bg-cyan-950 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 text-cyan-100 h-fit w-full py-6 gap-6 px-6">
      {/* First Section */}
      <div className="flex flex-col md:items-center  md:text-center">
        <Logo />
        <p className="text-cyan-100 mb-5 mb:px-6 lg:px-10">{footer.tagline}</p>
        <div className="flex gap-3">
          <a href={footer.facebook} target="_blank" rel="noopener noreferrer">
            <button className="border border-cyan-100 p-2 rounded-full">
              <img src={assets.facebook} className="h-4 w-4" alt="Facebook" />
            </button>
          </a>
          <a href={footer.instagram} target="_blank" rel="noopener noreferrer">
            <button className="border border-cyan-100 p-2 rounded-full">
              <img src={assets.instagram} className="h-4 w-4" alt="Instagram" />
            </button>
          </a>
          <a href={footer.x} target="_blank" rel="noopener noreferrer">
            <button className="border border-cyan-100 p-2 rounded-full">
              <img src={assets.x} className="h-4 w-4" alt="Twitter" />
            </button>
          </a>
          <a href={footer.youtube} target="_blank" rel="noopener noreferrer">
            <button className="border border-cyan-100 p-2 rounded-full">
              <img src={assets.youtube} className="h-4 w-4" alt="YouTube" />
            </button>
          </a>
        </div>
      </div>

      {/* Second Section */}
      <div className='flex md:justify-center mt-5'>
        <div className="flex flex-col items-start">
          <p className='text-xl mb-2 text-cyan-400'>Quick Links</p>
          <NavLink className="text-cyan-100 hover:text-cyan-400" to="/">Home</NavLink>
          <NavLink className="text-cyan-100 hover:text-cyan-400" to="/about">About</NavLink>
          <NavLink className="text-cyan-100 hover:text-cyan-400" to="/contact">Contact</NavLink>
        </div>
      </div>

     {/* Third Section - Display Office Details */}
<div className="flex flex-col mt-5 items-start sm:flex sm:justify-start  md:col-span-2 md:flex md:items-center md:text-center lg:col-span-1 lg:items-start lg:text-left">
  <p className="text-xl mb-2 text-cyan-400">Contact</p>
  
    <div className='flex flex-col  gap-1'>
    <div><p>{headOffice.headOfficeName}</p></div>
      <div><p>{headOffice.headOfficeAddress}</p></div>
      <div className='flex gap-3  md:justify-center lg:justify-start'><img src={assets.phone_icon_cyan} className='w-4 h-4 mt-1 ' alt="" /><p>{headOffice.headOfficeContactNo}</p></div>
      <a href={headOffice.headOfficeLocation} target="_blank"  className=" md:justify-center lg:justify-start flex gap-3  text-cyan-100  hover:text-cyan-400 ">
          <img src={assets.location_icon_cyan} className='h-4 w-4 mt-1' alt="" />View on Map</a>

          <NavLink to="/contact" className='mt-5 flex text-cyan-400 underline hover:text-cyan-600'><p>Contact for other offices </p><MoveUpRight className='h-5 w-5 mt-1'/></NavLink>

          <div>
              <p className="text-xl mb-2 text-cyan-400 mt-6">Email</p>
              <a href={footer.companyEmail} target="_blank"  className="text-cyan-100 md:justify-center lg:justify-start flex gap-3 ">
                        <img src={assets.mail_icon} className='h-4 w-4 mt-1' alt="" />{footer.companyEmail}</a>
          </div>


    </div>

  
</div>


    </div>
  );
};

export default Footer;
