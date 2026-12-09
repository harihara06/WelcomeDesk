/* eslint-disable */
import React, { useEffect, useRef, useState } from "react";
import { LogOut } from "lucide-react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ApiCall from "../../utility/ApiCall";
import { showError, showSuccess } from "../UI/toastUtils";
import {
  hasReadPermission,
  localStorageGetItem,
  removeCookie,
} from "../../utility/Utils";
import headerLogo from "../../assets/images/header-logo.svg";
import TutelarLogo from "../../assets/images/TutelarLogo.png";
import Logo from "../../assets/Login/Logo.svg";
import { IdleTimerProvider } from "react-idle-timer";

// User Dropdown Menu

const options = [
  { id: "cpv", label: "CPV", color: "#4F6BED" }, // soft blue
  { id: "rcu", label: "RCU", color: "#4DB6AC" }, // muted teal
  // { id: 'bgv', label: 'BGV', color: '#9C7AE6' }, // soft purple
];

export const handleLogout = () => {
  removeCookie("admin-refreshToken");
  removeCookie("admin-token");
  localStorage.clear();
  window.location.reload();
};

const Header = ({ onSidebarToggle }) => {
  // const userDetails = useUserStore((state) => state.userDetails);
  // const profileData = userDetails || {};
  const loginDetails = localStorageGetItem("userDetail");
  const [searchValue, setSearchValue] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [appIdInput, setAppIdInput] = useState("");
  const [searchList, setSearchList] = useState([]);
  const [isLoadingCase, setIsLoadingCase] = useState(false);
  const [animateText, setAnimateText] = useState(false);
  const animationTimeout = 2000;
  const TIMEOUT_DELAY = 1000;
  const num1800 = 1800;
  const [selected, setSelected] = useState(options[0]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateText(true), animationTimeout);
    return () => clearTimeout(timer);
  }, []);

  const getCaseList = key => {
    let serviceType = "cpv";

    if (selected?.id === "cpv") {
      serviceType = "cpv";
    } else if (selected?.id === "rcu") {
      serviceType = "rcu";
    } else if (selected?.id === "bgv") {
      serviceType = "bgv";
    }

    setIsLoadingCase(true);
    let queryValue = "";
    if (searchValue && key !== "open") {
      queryValue += `&caseId=${searchValue}`;
    }
    if (appIdInput && key !== "open") {
      queryValue += `&applicationNumber=${appIdInput}`;
    }
    let paramValue = "";
    if (hasReadPermission("688248f6045d25460034b0e0")) {
      paramValue += "all";
    } else if (hasReadPermission("68888812a2cf1fd8c0bdf3b3")) {
      paramValue += "bo";
    } else if (hasReadPermission("6888c28fa2cf1fd8c0bdf872")) {
      paramValue += "qc";
    }
    ApiCall.get(
      `${serviceType}/${paramValue}?page=${page}&limit=10&${serviceType}Search=true${queryValue}`,
      response => {
        if (response?.success) {
          let newData = [];
          if (serviceType === "cpv") {
            newData = Array.isArray(response?.data) ? response.data : [];
          } else if (serviceType === "rcu") {
            newData = Array.isArray(response?.data?.cases)
              ? response.data?.cases
              : [];
          }
          // const newData = Array.isArray(response?.data) ? response.data : [];
          if (newData?.length === 0) {
            setHasMore(false);
          }
          setIsLoadingCase(false);
          if (page > 1) {
            setSearchList(prevList => {
              const merged = [...prevList, ...newData];
              const unique = [
                ...new Map(merged.map(item => [item.caseId, item])).values(),
              ];
              return unique;
            });
          } else {
            const unique = [
              ...new Map(
                (newData ?? []).map(item => [item.caseId, item])
              ).values(),
            ];
            setSearchList(unique);
          }

          // if (page > 1) {
          //   setSearchList(prevList => [...prevList, ...(newData ?? [])]);
          // } else {
          //   setSearchList(newData);
          // }
        } else {
          showError(response?.message);
        }
      }
    );
  };
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getCaseList();
  }, [page, searchValue, appIdInput]);

  const onIdle = () => {
    // showSuccess("Your session timed out");
    setTimeout(() => {
      window.showSessionOutModal();
      if (window.showSessionOutModal) {
        removeCookie("admin-token");
        removeCookie("admin-refreshToken");
        localStorage.clear();
      }
    }, TIMEOUT_DELAY);
  };

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        closeOnClick
        pauseOnHover
        draggable
      />
      <header className="h-18   bg-white flex items-center justify-between px-27">
        <IdleTimerProvider
          timeout={TIMEOUT_DELAY * num1800}
          onIdle={onIdle}
        ></IdleTimerProvider>
        <div className="flex items-center space-x-4">
          <img src={Logo} alt="viyani" className="w-30" />
        </div>

        <div className="flex items-center space-x-3 ">
          <div className="h-6 w-px bg-[#2a3f644d] mx-4 mr-6"></div>

          <div className="w-8 h-8 bg-linear-to-r from-[#3FC4DC] to-[#47C0B5] rounded-full flex items-center justify-center text-white text-sm font-medium mr-2">
            JD
          </div>
          <div className="text-left">
            <div className="text-sm font-medium text-[#010101]">John Doe</div>

            <div className="text-xs text-[#010101B2] capitalize">
              johndoe13@gmail.com
            </div>
          </div>
          <div onClick={() => handleLogout()} className="cursor-pointer">
            <LogOut className="text-[#010101B2] ml-2" size={18} />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
