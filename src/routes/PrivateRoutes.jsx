/* eslint-disable */
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getCookie } from "../utility/Utils";

// Replace this with Zustand or your auth logic
const isAuthenticated = () => getCookie("admin-refreshToken");
console.log(isAuthenticated, "isAuthenticated");
const PrivateRoutes = () =>
  isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;

export default PrivateRoutes;
