import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";

import FinancialReport from "./pages/FinancialReport.jsx";
import CompanyOutcomes from "./pages/CompanyOutcomes.jsx";
import BoardMeetingOutcomes from "./pages/BoardMeetingOutcomes.jsx";
import UpcomingEventsList from "./pages/UpcomingEventsList.jsx";
import IpoPage from "./pages/IpoPage.jsx";

import AdminLogin from "./admin/components/AdminLogin.jsx";
import AdminSignup from "./admin/components/AdminSignup.jsx";
import AdminHome from "./admin/pages/AdminHome.jsx";

export default function App() {
  const location = useLocation();

  // Admin pages should NOT show navbar + hero
  const isAdminPage =
    location.pathname === "/admin-login" ||
    location.pathname === "/admin-signup" ||
    location.pathname === "/admin-home";

  return (
    <>
      {!isAdminPage && <Navbar />}
      {!isAdminPage && location.pathname === "/" && <HeroSection />}

      <Routes>
        {/* USER ROUTES */}
        <Route path="/financial-reports" element={<FinancialReport />} />
        <Route path="/company-outcomes" element={<CompanyOutcomes />} />
        <Route path="/board-meeting-outcomes" element={<BoardMeetingOutcomes />} />
        <Route path="/upcoming-events-list" element={<UpcomingEventsList />} />
        <Route path="/ipo" element={<IpoPage />} />

        {/* ADMIN ROUTES */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-signup" element={<AdminSignup />} />

        {/* ADMIN HOME ROUTE */}
        <Route path="/admin-home" element={<AdminHome />} />

        {/* DEFAULT ROUTE */}
        <Route path="/" element={<HeroSection />} />
      </Routes>
    </>
  );
}
