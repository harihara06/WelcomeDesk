import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

import { User, Settings, LogOut, ChevronDown } from "lucide-react";
import ViewProfile from "../../pages/Profile/ViewProfile";
import { localStorageGetItem, removeCookie } from "../../utility/Utils";
import ApiCall from "../../utility/ApiCall";
import { showSuccess } from "../UI/toastUtils";

const UserProfileDropdown = () => {
  const TIMEDELAY = 1000;
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const loginDetails = localStorageGetItem("userDetail");
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    const data = {
      deviceId: JSON.parse(localStorage.getItem("deviceId")),
    };
    ApiCall.post("user/logout", data, response => {
      if (response?.success) {
        showSuccess(response?.message);
        setTimeout(() => {
          removeCookie("admin-refreshToken");
          removeCookie("admin-token");
          localStorage.clear();
          window.location.reload();
        }, TIMEDELAY);
      }
    });
  };

  const toggleProfileModal = () => {
    setProfileOpen(!profileOpen);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Button */}
      <div
        className="p-default bg-primary-theme"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center space-x-3 rounded-lg p-3 bg-[#ffffff1a] backdrop-blur-md cursor-pointer">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
            JD
          </div>
          <div className="flex-1">
            <div className="text-[#E7E8E9] text-sm font-medium">John Doe</div>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute bottom-full left-[16px] w-60 bg-gradient-to-br from-primary-theme to-purple-600 rounded-2xl shadow-xl border border-blue-400/30 overflow-hidden">
          {/* Menu Items */}
          <div className="p-2">
            <button
              className="w-full flex items-center space-x-3 text-white hover:bg-white/10 rounded-xl px-4 py-3 transition-colors duration-200 text-left text-[15px] cursor-pointer"
              onClick={toggleProfileModal}
            >
              <User className="w-4 h-4" />
              <span>View Profile</span>
            </button>
            <Link to="/settings">
              <button className="w-full flex items-center space-x-3 text-white hover:bg-white/10 rounded-xl px-4 py-3 transition-colors duration-200 text-left text-[15px] cursor-pointer">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </button>
            </Link>

            <div className="border-t border-white/20 my-2"></div>

            <button
              className="w-full flex items-center space-x-3 text-white hover:bg-white/10 rounded-xl px-4 py-3 transition-colors duration-200 text-left text-[15px] cursor-pointer"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center px-4 py-3 bg-black/10 text-white/70 text-sm">
            <span>Version {loginDetails?.version}</span>
          </div>
        </div>
      )}
      {profileOpen && (
        <ViewProfile isOpen={profileOpen} onClose={toggleProfileModal} />
      )}
    </div>
  );
};

export default UserProfileDropdown;
