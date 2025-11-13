import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FinancialReport from "./pages/FinancialReport.jsx";
import CompanyOutcomes from "./pages/CompanyOutcomes.jsx";
import BoardMeetingOutcomes from "./pages/BoardMeetingOutcomes.jsx";
import UpcomingEventsList from "./pages/UpcomingEventsList.jsx";
import AdminLogin from "./components/AdminLogin.jsx";
import AdminSignup from "./components/AdminSignup.jsx";
import IpoPage from "./pages/IpoPage.jsx";

export default function App() {
  const location = useLocation();
  // Show admin auth pages only for admin routes
  if (location.pathname === "/admin-login") {
    return <AdminLogin />;
  }
  if (location.pathname === "/admin-signup") {
    return <AdminSignup />;
  }
  
  // User routes (no authentication required)
  return (
    <>
      <Navbar />
      {location.pathname === "/" && <HeroSection />}
      <Routes>
        <Route path="/financial-reports" element={<FinancialReport />} />
        <Route path="/company-outcomes" element={<CompanyOutcomes />} />
        <Route path="/board-meeting-outcomes" element={<BoardMeetingOutcomes />} />
        <Route path="/upcoming-events-list" element={<UpcomingEventsList />} />
        <Route path="/ipo" element={<IpoPage />} />
      </Routes>
    </>
  );
}
