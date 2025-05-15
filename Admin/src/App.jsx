import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminPanel from "./pages/Dashboard";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./context/ProtectedRoute";
import { useContext } from "react";
import { AppContent } from "./context/AppContext";
import Dashboard from "./pages/Dashboard";
import DashboardUsers from "./pages/DashboardUsers";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Footer from "./pages/Footer";
import ToursSettings from "./pages/ToursSettings";
import AddTours from "./pages/AddTours";
import AvailableDates from "./pages/AvailableDates";
import Booking from "./pages/Booking";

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
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/footer" element={<Footer/>}/>
          <Route path="/tours-settings" element={<ToursSettings/>}/>
          <Route path="/add-tours" element={<AddTours/>}/>
          <Route path="/add-dates" element={<AvailableDates/>}/>
          <Route path="/bookings" element={<Booking/>}/>

        </Route>
      </Routes>
  );
};

export default App;
