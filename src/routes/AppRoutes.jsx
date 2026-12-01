import React, { Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes";
import PublicRoute from "./PublicRoutes";
import PrivateRouteList from "./PrivateRoutesList";
import PublicRouteList from "./PublicRoutesList";
import Loader from "../components/UI/Loader";
// import "../styles/ANTD/Dashboard.css";
// import SessionOut from "../components/customPages/SessionOut";
import AOS from "aos";
import "aos/dist/aos.css";
// import NetworkError from "../components/Layout/NetworkError";
const AppRoutes = () => {
  const consoleMethods = [
    "log",
    "error",
    "debug",
    "warn",
    "info",
    "trace",
    "table",
    "group",
    "groupEnd",
  ];
  useEffect(() => {
    if (window?.location?.hostname !== "localhost") {
      consoleMethods.forEach(method => {
        console[method] = () => {
          // Intentionally left empty to disable console methods in non-localhost environments
        };
      });
    }
  }, []);

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <BrowserRouter>
      {/* <NetworkError> */}
      <Suspense fallback={<Loader />}>
        {/* {sessionExpired && <SessionOut />} */}
        {/* <SessionOut /> */}
        <Routes>
          <Route element={<PublicRoute />}>{PublicRouteList()}</Route>
          <Route element={<PrivateRoutes />}>{PrivateRouteList()}</Route>
        </Routes>
      </Suspense>
      {/* </NetworkError> */}
    </BrowserRouter>
  );
};

export default AppRoutes;
