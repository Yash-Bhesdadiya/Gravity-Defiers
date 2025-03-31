import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { AppContent } from '../context/appContext';
import axios from 'axios';
import { assets } from "../assets/assets";
import Footer from '../components/Footer';



const Contact = () => {
    const { backendUrl } = useContext(AppContent);
    
    const API_URL = `${backendUrl}/contacts`;
    const API_URL_HEADOFFICE = `${backendUrl}/contacts/head-office`;

      const [headOffice, setHeadOffice] = useState({ HeadOfficeName: "", HeadOfficeAddress: "", headOfficeContactNo: "", HeadOfficeLocation:""  });
    
    const [contacts, setContacts] = useState([]);



    const fetchContacts = async () => {
        try {
          const res = await axios.get(API_URL);
          setContacts(res.data);
        } catch (err) {
          console.error("Error fetching contacts:", err);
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


      useEffect(() => {
        fetchContacts();
        fetchHeadOffice();
      }, []);


  return (
    <div className='overscroll-none '>
  <div className='bg-cyan-800  lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]'>
         <Navbar />
         <h1 className='text-3xl max-sm:text-2xl max-sm:py-3  py-6 font-bold text-cyan-100 mb-10'>Contact</h1>
         </div>
         {/* <div className="pb-6 lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]">

         
     </div> */}


  <div className="pb-6 lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]">
  {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"> */}

     {/* </div> */}

    {contacts.length === 0 ? (
      <p className="text-center text-gray-500">No office found.</p>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">

        {/* head office */}
<div className="bg-cyan-100 lg:mx-20 p-4 max-w-xl rounded-lg shadow flex flex-col">
       <div className='flex flex-col gap-2'>
         <h4 className="font-bold text-cyan-800 text-2xl">{headOffice.headOfficeName}</h4>
         <p className=" text-gray-600 whitespace-pre-wrap break-words text-justify">{headOffice.headOfficeAddress}</p>
         <p className=" text-gray-600">{headOffice.headOfficeContactNo}</p>
         <p className="text-md cursor-pointer">
           <a href={headOffice.headOfficeLocation} target="_blank" rel="noopener noreferrer" className="text-cyan-800 flex items-center">
             View on Map
             <img src={assets.location_icon} className='h-4 w-4 ml-1' alt="" />
           </a>
         </p>
       </div>
     </div>
             {/* head office */}

        {contacts.map((contact) => (
          <div key={contact.id} className="bg-slate-100 lg:mx-20 p-4 max-w-xl rounded-lg shadow flex flex-col">
            <div className='flex flex-col gap-2'>
              <h4 className="font-bold">{contact.officeName}</h4>
              <p className=" text-gray-600 whitespace-pre-wrap break-words text-justify">{contact.officeAddress}</p>
              <p className=" text-gray-600">{contact.contactNo}</p>
              <p className="text-md cursor-pointer">
                <a href={contact.officeLocation} target="_blank" rel="noopener noreferrer" className="text-cyan-800 flex items-center">
                  View on Map
                  <img src={assets.location_icon} className='h-4 w-4 ml-1' alt="" />
                </a>
              </p>
            </div>
          </div>
        ))}
      </div>
    )}
    
  </div>
  <Footer/>
</div>

  )
}

export default Contact
