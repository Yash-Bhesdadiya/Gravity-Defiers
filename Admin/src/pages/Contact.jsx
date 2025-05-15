import React, { useContext, useEffect, useState } from 'react'
import AdminNavbar from '../components/AdminNavbar'
import AdminSidebar from '../components/AdminSidebar'
import { AppContent } from '../context/AppContext';
import { assets } from "../assets/assets";


import axios from 'axios';



const Contact = () => {
      const { backendUrl } = useContext(AppContent);
    
    const API_URL = `${backendUrl}/contacts`;
    const API_URL_HEADOFFICE = `${backendUrl}/contacts/head-office`;
 


    const [contacts, setContacts] = useState([]);
    const [form, setForm] = useState({ officeName: "", officeAddress: "", contactNo: "", officeLocation:"" });
    const [editingId, setEditingId] = useState(null);

  // head office
  
      const [headOffice, setHeadOffice] = useState({ HeadOfficeName: "", HeadOfficeAddress: "", headOfficeContactNo: "", HeadOfficeLocation:""  });
    const [headOfficeForm, setHeadOfficeForm] = useState({ HeadOfficeName: "", HeadOfficeAddress: "", headOfficeContactNo: "", HeadOfficeLocation:"" });
  
    // Fetch contacts
    const fetchContacts = async () => {
      try {
        const res = await axios.get(API_URL);
        setContacts(res.data);
      } catch (err) {
        console.error("Error fetching contacts:", err);
      }
    };
  
    useEffect(() => {
      fetchContacts();
    }, []);
  
    // Handle input change
    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };
  
    // Add or Update Contact
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        if (editingId) {
          await axios.put(`${API_URL}/${editingId}`, form);
        } else {
          await axios.post(API_URL, form);
        }
        fetchContacts();
        setForm({ officeName: "", officeAddress: "", contactNo: "", officeLocation:""  });
        setEditingId(null);
      } catch (err) {
        console.error("Error saving contact:", err);
      }
    }; 
  
    // Edit Contact
    const handleEdit = (contact) => {
      setForm(contact);
      setEditingId(contact.id);
    };
  
    // Delete Contact
    const handleDelete = async (id) => {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchContacts();
      } catch (err) {
        console.error("Error deleting contact:", err);
      }
    };


    //Head office

    const fetchHeadOffice = async () => {
      try {
        const res = await axios.get(API_URL_HEADOFFICE);
        setHeadOffice(res.data || { headOfficeName: "", headOfficeAddress: "", headOfficeContactNo: "", headOfficeLocation:"" });
        setHeadOfficeForm(res.data || { headOfficeName: "", headOfficeAddress: "", headOfficeContactNo: "", headOfficeLocation:"" });
      } catch (err) {
        console.error("Error fetching Head Office:", err);
      }
    };
  
    useEffect(() => {
      fetchHeadOffice();
    }, []);
  
    const handleChangeHeadOffice = (e) => {
      setHeadOfficeForm({ ...headOfficeForm, [e.target.name]: e.target.value });
    };
  
    const handleSubmitHeadOffice = async (e) => {
      e.preventDefault();
      try {
        await axios.put(API_URL_HEADOFFICE, headOfficeForm);
        fetchHeadOffice();
      } catch (err) {
        console.error("Error updating Head Office:", err);
      }
    };
  


  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <AdminNavbar />
      <div className="flex flex-grow">
        <AdminSidebar />

        <div className="p-6 justify-evenly lg:flex gap-10 w-full">
<div className='flex flex-col w-full'>
          {/*Head office form */}
          <form onSubmit={handleSubmitHeadOffice} className="flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full max-w-xl max-h-fit  mb-6">
      <h1 className="text-3xl max-sm:text-xl md:text-2xl font-bold mb-6">Head Office</h1>

        <input type="text" name="headOfficeName" value={headOfficeForm.headOfficeName} onChange={handleChangeHeadOffice} placeholder="Head Office Name" className="input-field border border-cyan-900 p-2 " required />
        <textarea type="text" cols="30" rows="4" name="headOfficeAddress" value={headOfficeForm.headOfficeAddress} onChange={handleChangeHeadOffice} placeholder="Head Office Address" className="input-field border border-cyan-900 p-2" required />
        <input type="text" name="headOfficeContactNo" value={headOfficeForm.headOfficeContactNo} onChange={handleChangeHeadOffice} placeholder="Contact Number" className="input-field border border-cyan-900 p-2" required />
        <input
                type="url"
                name="headOfficeLocation"
                value={headOfficeForm.headOfficeLocation}
                onChange={handleChangeHeadOffice}
                placeholder="Head Office Google Maps Link"
                className="input-field border border-cyan-900 p-2"
              />

        <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4">
          Update 
        </button>
      </form>
 
      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full max-w-xl max-h-fit  mb-6">
      <h1 className="text-3xl max-sm:text-xl md:text-2xl font-bold mb-6">Add Office</h1>

        <input type="text" name="officeName" value={form.officeName} onChange={handleChange} placeholder="Office Name" className="input-field border border-cyan-900 p-2 " required />
        <textarea type="text" cols="30" rows="4" name="officeAddress" value={form.officeAddress} onChange={handleChange} placeholder="Office Address" className="input-field border border-cyan-900 p-2" required />
        <input type="text" name="contactNo" value={form.contactNo} onChange={handleChange} placeholder="Contact Number" className="input-field border border-cyan-900 p-2" required />
        <input
                type="url"
                name="officeLocation"
                value={form.officeLocation}
                onChange={handleChange}
                placeholder="Google Maps Link"
                className="input-field border border-cyan-900 p-2"
              />

        <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4">
          {editingId ? "Update Details" : "Add Office"}
        </button>
      </form>
      </div>



      {/* Head Office  */}


      <div className="w-full mt-5 max-w-xl">
      <div className="bg-cyan-800 p-4 mb-10 rounded-lg shadow justify-between items-center">
      <h1 className='text-3xl text-cyan-400 font-bold mb-5'>{headOffice.headOfficeName}</h1>

      <div className='max-w-[70%] flex flex-col gap-2 '>
                <p className="text-sm text-cyan-100 whitespace-pre-wrap break-words text-justify">{headOffice.headOfficeAddress}</p>
                <p className="text-sm text-cyan-100">{headOffice.headOfficeContactNo}</p>
                <p className="text-sm text-cyan-100 whitespace-pre-wrap break-words cursor-pointer">
  <a href={headOffice.headOfficeLocation} target="_blank" rel="noopener noreferrer" className="text-cyan-800 bg-cyan-100 p-3 rounded flex items-center ">
    View on Map <img src={assets.location_icon} className='h-4 w-4' alt="" />
  </a> 
</p> 

              </div>
              </div>
      {/* </div> */}

      {/* Contacts List */}
      {/* <div className="w-full mt-5 max-w-xl"> */}
        {contacts.length === 0 ? (
          <p className="text-center text-gray-500">No office found.</p>
        ) : (
          contacts.map((contact) => (
            <div key={contact.id} className="bg-white p-4 mb-2 rounded-lg shadow flex justify-between items-center">
              <div className='max-w-[70%] flex flex-col gap-2 '>
                <p className="font-bold">{contact.officeName}</p>
                <p className="text-sm text-gray-500 whitespace-pre-wrap break-words text-justify">{contact.officeAddress}</p>
                <p className="text-sm text-gray-500">{contact.contactNo}</p>
                <p className="text-sm text-gray-500 whitespace-pre-wrap break-words cursor-pointer">
  <a href={contact.officeLocation} target="_blank" rel="noopener noreferrer" className="text-cyan-800 flex items-center ">
    View on Map <img src={assets.location_icon} className='h-4 w-4' alt="" />
  </a> 
</p>

              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(contact)} className="px-3 py-1 ">
                            <img src={assets.edit_icon} className='h-4 w-4' alt="" />
                  
                </button>
                <button onClick={() => handleDelete(contact.id)} className="px-3 py-1 ">
                <img src={assets.delete_icon} className='h-4 w-4' alt="" />

                </button>
              </div>
            </div>
          ))
        )}
      </div>

     
    </div>

        </div>

</div>
  )
}

export default Contact
