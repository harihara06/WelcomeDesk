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
import TutelarLogo from "../../assets/Login/Logo.svg";
import { IdleTimerProvider } from "react-idle-timer";
import LogoutModal from "../Modals/LogoutModal";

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
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  // TODO: replace the fallbacks with the real candidate details from login
  const candidateName = loginDetails?.name || "Kavisree R";
  const onboardingId = loginDetails?.onboardingId || "ONB-2612-0041";
  const initials = candidateName
    .split(" ")
    .map(w => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const [savedAt] = useState(() =>
    new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    })
  );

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
      <header className="h-[60px] bg-white border-b border-[#EDEDED] flex items-center justify-between px-4 md:px-[7%]">
        <IdleTimerProvider
          timeout={TIMEOUT_DELAY * num1800}
          onIdle={onIdle}
        ></IdleTimerProvider>
        <div className="flex items-center gap-3">
          <svg width="22" height="19" viewBox="0 0 26 22" fill="none">
            <path d="M0 0h8l5 11 5-11h8L13 22z" fill="#1E899F" />
          </svg>
          <span className="font-bold tracking-[0.2em] text-[15px] text-[#0f1b24]">
            VIYANI
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 md:gap-5">
          <span className="hidden sm:flex items-center gap-1.5 text-[13px] text-[#374151]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
            Saved {savedAt}
          </span>
          <a
            href="mailto:hr@xylium.com"
            className="text-[12px] sm:text-[13px] text-[#1E899F] border border-[#cfe3e8] rounded-full px-3 sm:px-4 py-1 sm:py-1.5 hover:bg-[#F2F9FB] whitespace-nowrap"
          >
            Need help?<span className="hidden sm:inline"> Contact HR</span>
          </a>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#1f6f82] rounded-full flex items-center justify-center text-white text-[12px] font-semibold">
              {initials}
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <div className="text-[13px] font-semibold text-[#101828]">
                {candidateName}
              </div>
              <div className="text-[12px] text-gray-500">{onboardingId}</div>
            </div>
          </div>
          <div
            onClick={() => setShowLogoutModal(true)}
            className="cursor-pointer"
          >
            <LogOut className="text-[#6B7280]" size={18} />
          </div>
        </div>
      </header>
      <LogoutModal
        open={showLogoutModal}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
      />
    </>
  );
};

export default Header;
