import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react"; // Install `lucide-react` for icons

import { AppContent } from "../context/AppContext";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { backendUrl, setIsLoggedIn } = useContext(AppContent);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const onSubmitHandler = async (e) => {
    e.preventDefault();
    axios.defaults.withCredentials = true;

    try {
      const response = await axios.post(
        `${backendUrl}/api/auth/login`,
        { email, password },
        { withCredentials: true }
      );
      const data = response.data;

      if (data?.success) {
        console.log("Login successful");
        setIsLoggedIn(true);

        if (data.user?.role === "ADMIN") {
          navigate("/dashboard"); // Redirect to admin panel
        } else {
          toast.error("Access Denied!");
        }
      } else {
        toast.error(data.message || "Something went wrong!");
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      toast.error(errorMessage);
      console.error("Error:", errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <div className="flex items-center bg-cyan-700 px-4 py-3 shadow-md shadow-cyan-900 lg:px-8">
        <img src={assets.logo} className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl" alt="Logo" />
        <h1 className="text-cyan-100 text-xl sm:text-2xl lg:text-3xl font-semibold flex-grow text-center">
          ADMIN PANEL
        </h1>
      </div>

      {/* Login Form Container */}
      <div className="flex items-center justify-center flex-grow px-4">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg text-cyan-100 bg-cyan-950 p-6 sm:p-10 rounded-lg shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-cyan-100 mb-6 sm:mb-10">
            Admin Login
          </h2>

          <form onSubmit={onSubmitHandler}>
            {/* Email Input */}
            <div className="mb-4 flex items-center gap-3 px-4 py-2.5 rounded-full bg-cyan-900">
              <img src={assets.mail_icon} alt="Email Icon" className="w-5 h-5 sm:w-6 sm:h-6" />
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                className="bg-transparent outline-none w-full placeholder-gray-300 text-sm sm:text-base"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Password Input */}
            <div className="mb-4 flex items-center gap-3 px-4 py-2.5 rounded-full bg-cyan-900">
              <img src={assets.lock_icon} alt="Lock Icon" className="w-5 h-5 sm:w-6 sm:h-6" />
              <input
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        type={showPassword ? "text" : "password"}
        className="bg-transparent w-full outline-none placeholder-slate-300 text-sm sm:text-base"
        placeholder="Enter your password"
        required
      />
               <button type="button" onClick={() => setShowPassword(!showPassword)}>
        {showPassword ? (
          <EyeOff className="text-cyan-100 w-5 h-5" />
        ) : (
          <Eye className="text-cyan-100 w-5 h-5" />
        )}
      </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-cyan-600 rounded-full text-white py-2 sm:py-3 text-sm sm:text-base hover:bg-cyan-700 transition duration-200"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
