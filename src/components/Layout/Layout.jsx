/* eslint-disable */
import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
// import Sidebar from "./sidebar";
import Header from "./Header";
// import useUserStore from "../../store/useUserStore";
import { localStorageGetItem } from "../../utility/Utils";
import Loader from "../UI/Loader";
import Footer from "./Footer";
// import useAppStore from "../../store/useAppStore";

const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const currentPath = location?.pathname;
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };
  // const fetchUserDetails = useUserStore(state => state.fetchUserDetails);
  // const userDetails = useUserStore(state => state.userDetails);

  // useEffect(() => {
  //   if (!userDetails && currentPath !== "/bad-gateway") {
  //     fetchUserDetails();
  //   }
  // }, []);
  // const handleFilterSearch = useAppStore(state => state.handleFilterSearch);

  // useEffect(() => {
  //   handleFilterSearch("");
  // }, [location.pathname, handleFilterSearch]);

  return (
    <>
      {/* {!localStorageGetItem("userDetails") ? (
        <Loader />
      ) : ( */}
      <div className="flex h-screen overflow-hidden pr-0">
        {/* <Sidebar isCollapsed={sidebarCollapsed} onToggle={toggleSidebar} /> */}
        <div className="flex flex-col flex-1 min-w-0">
          {currentPath !== "/bad-gateway" && (
            <Header onSidebarToggle={toggleSidebar} />
          )}
          {/* <main className="flex-1 overflow-y-auto"> */}
          <main className="flex-1 overflow-y-auto">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
      {/* )} */}
    </>
  );
};

export default Layout;
