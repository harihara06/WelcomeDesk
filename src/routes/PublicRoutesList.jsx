import React from "react";
import { Route, Navigate } from "react-router-dom";
const Login = React.lazy(() => import("../pages/Login/index"));
const PublicRoutesList = () => {
  return (
    <>
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </>
  );
};

export default PublicRoutesList;
