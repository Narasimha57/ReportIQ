import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  // Check for token in localStorage (or your auth state management)
  const token = localStorage.getItem("adminToken");

  // If token exists, render child routes
  // If not, redirect to home page
  return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
