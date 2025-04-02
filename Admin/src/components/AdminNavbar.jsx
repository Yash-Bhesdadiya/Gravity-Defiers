import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContent } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import {Power } from "lucide-react"; // Install `lucide-react` for icons

import axios from "axios";
import { toast } from "react-toastify";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const { backendUrl, setUserData, setIsLoggedIn } = useContext(AppContent);

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(`${backendUrl}/api/auth/logout`);
      if (data.success) {
        setIsLoggedIn(false);
        setUserData(false);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex items-center w-full  justify-between bg-cyan-700 px-4 py-3 shadow-md shadow-cyan-900 lg:px-8">
      {/* Logo */}
      <img src={assets.logo} className="w-20 h-20 rounded-3xl cursor-pointer" onClick={() =>{navigate('/dashboard'); }}  alt="Logo" />

      {/* Title */}
      <h1 className="text-cyan-100 text-xl sm:text-2xl lg:text-3xl font-semibold text-center cursor-pointer" onClick={() =>{navigate('/dashboard'); }}>
        DASHBOARD
      </h1>

      {/* Logout Button */}
      <button
        onClick={logout}
        className="flex items-center gap-2  rounded-full px-4 sm:px-6 py-2 text-white bg-cyan-900 hover:bg-cyan-950 transition-all"
      >
        <Power className="h-4 w-4" />
        <span className="hidden sm:inline">Logout</span>

      </button>
    </div>
  );
};

export default AdminNavbar;
