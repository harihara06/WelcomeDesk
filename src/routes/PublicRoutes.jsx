import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getCookie } from "../utility/Utils";

// Optional: redirect authenticated users away from login page
const PublicRoute = () => {
  const isLoggedIn = getCookie("admin-refreshToken");

  return !isLoggedIn ? <Outlet /> : <Navigate to="/onboarding-forms" replace />;
};

export default PublicRoute;
