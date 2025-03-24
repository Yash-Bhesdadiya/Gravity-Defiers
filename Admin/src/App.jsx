import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminPanel from "./pages/Dashboard";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./context/ProtectedRoute";
import { useContext } from "react";
import { AppContent } from "./context/AppContext";
import Dashboard from "./pages/Dashboard";
import DashboardUsers from "./pages/DashboardUsers";

const App = () => {
  const { backendUrl } = useContext(AppContent);

  return (
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<AdminLogin />} />
        
        {/* Protected Admin Route */}
        <Route element={<ProtectedRoute backendUrl={backendUrl} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<DashboardUsers/>}/>
        </Route>
      </Routes>
  );
};

export default App;
