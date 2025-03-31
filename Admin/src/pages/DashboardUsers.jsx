import React, { useContext, useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import AdminSidebar from "../components/AdminSidebar";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContent } from "../context/AppContext";

const DashboardUsers = () => {
  const [userData, setUserData] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // Search state
  const { backendUrl } = useContext(AppContent);

  useEffect(() => {
    console.log("Backend URL:", backendUrl);
    getAllUserData();
  }, []);

  const getAllUserData = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/user-detail`, {
        withCredentials: true,
      });

      console.log("API Response:", data);
      if (data.success && Array.isArray(data.data)) {
        setUserData(data.data);
      } else {
        toast.error(data.message || "Invalid response format");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error(error.message);
    }
  };

  // 🔍 Filter users based on search query
  const filteredUsers = userData?.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <AdminNavbar />
      <div className="flex flex-grow">
        <AdminSidebar />

        {/* Main Content */}
        <div className="p-6 w-full">
          {/* Search Input */}
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-cyan-700"
          />
          {/* Responsive Table Container */}
          <div className="overflow-x-auto shadow-lg rounded-lg">
            <table className="min-w-full bg-white border border-gray-200">
              <thead className="bg-cyan-800 text-white">
                <tr>
                  <th className="p-3 text-left border border-gray-200">Sr.</th>
                  <th className="p-3 text-left border border-gray-200">Name</th>
                  <th className="p-3 text-left border border-gray-200">Email</th>
                  <th className="p-3 text-left border border-gray-200">Role</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers?.length > 0 ? (
                  filteredUsers.map((user,index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-200 hover:bg-gray-100 transition-all"
                    >
                      <td className="p-3 border border-gray-200">{index+1}</td>
                      <td className="p-3 border border-gray-200">{user.name}</td>
                      <td className="p-3 border border-gray-200">{user.email}</td>
                      <td className="p-3 border border-gray-200">
                        <span
                          className={`px-2 py-1 rounded text-white ${
                            user.role === "ADMIN"
                              ? "bg-blue-600"
                              : "bg-green-600"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="p-3 text-center">
                      {userData === null ? "Loading users..." : "No matching users found"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardUsers;
