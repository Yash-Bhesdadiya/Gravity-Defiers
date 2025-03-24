import { Navigate, Outlet } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

const ProtectedRoute = ({ backendUrl }) => {
  const [isAuthorized, setIsAuthorized] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const checkAdmin = async () => {
      try {
        const response = await axios.get(`${backendUrl}/api/auth/is-auth`, {
          withCredentials: true,
        });

        console.log("Auth Check Response:", response.data); // Debugging log

        if (isMounted) {
          // ✅ Fix: Ensure `user` exists before checking role
          if (response.data.success && response.data.user && response.data.user.role === "ADMIN") {
            setIsAuthorized(true);
          } else {
            setIsAuthorized(false);
          }
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Auth Check Error:", error);
        if (isMounted) {
          setIsAuthorized(false);
          setIsLoading(false);
        }
      }
    };

    checkAdmin();

    return () => {
      isMounted = false;
    };
  }, [backendUrl]);

  if (isLoading) return <p>Checking authorization...</p>;

  return isAuthorized ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
