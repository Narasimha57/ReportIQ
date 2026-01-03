import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import ProtectedRoute from "./components/ProtectedRoute";

import FinancialReport from "./pages/FinancialReport.jsx";
import CompanyOutcomes from "./pages/CompanyOutcomes.jsx";
import BoardMeetingOutcomes from "./pages/BoardMeetingOutcomes.jsx";
import UpcomingEventsList from "./pages/UpcomingEventsList.jsx";
import IpoPage from "./pages/IpoPage.jsx";
import QAPage from "./pages/QAPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";

import AdminLogin from "./admin/components/AdminLogin.jsx";
import AdminSignup from "./admin/components/AdminSignup.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";

export default function App() {
  const location = useLocation();

  // Admin pages should NOT show navbar + hero
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Navbar />}

      <Routes>
        {/* PUBLIC USER ROUTES */}
        <Route path="/" element={<HeroSection />} />
        <Route path="/financial-reports" element={<FinancialReport />} />
        <Route path="/company-outcomes" element={<CompanyOutcomes />} />
        <Route
          path="/board-meeting-outcomes"
          element={<BoardMeetingOutcomes />}
        />
        <Route path="/upcoming-events-list" element={<UpcomingEventsList />} />
        <Route path="/ipo" element={<IpoPage />} />
        <Route path="/qa" element={<QAPage />} />
        <Route path="/search" element={<SearchPage />} />

        {/* PUBLIC ADMIN AUTH ROUTES */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-signup" element={<AdminSignup />} />

        {/* PROTECTED ADMIN ROUTES */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin-home" element={<AdminDashboard />} />
        </Route>

        {/* FALLBACK ROUTE */}
        <Route path="*" element={<HeroSection />} />
      </Routes>

      {!isAdminPage && <Footer />}
    </>
  );
}
