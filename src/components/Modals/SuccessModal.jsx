import React, { useEffect } from "react";
import { Modal } from "antd";
import SuccessAnimation from "../Lottie/SuccessAnimation";
import { removeCookie } from "../../utility/Utils";
// import { removeCookie } from "../../utility/Utils";

const SuccessModal = ({ visible }) => {
  const TIMER = 3000;

  const handleLogout = () => {
    console.log("Logout");
    removeCookie("admin-refreshToken");
    removeCookie("admin-token");
    localStorage.clear();
    window.location.reload();
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      handleLogout();
    }, TIMER);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Modal
      open={visible}
      footer={null}
      width={500}
      className="rounded-lg"
      centered
      closable={false}
      zIndex={4000}
    >
      <div className="p-6">
        <div className="flex justify-center items-center flex-col mb-4">
          <SuccessAnimation />
          <div className="text-[18px] font-bold">
            {" "}
            Pre-Onboarding Form submitted successfully
          </div>
          {/* <div className="text-sm text-gray-400 mt-2">
            Pre-Onboarding Form submitted successfully
          </div> */}
        </div>
      </div>
    </Modal>
  );
};

export default SuccessModal;
