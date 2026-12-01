// src/utils/toastUtils.jsx
import { toast } from "react-toastify";
import { CircleCheckBig, TriangleAlert, CircleX } from "lucide-react";
import React from "react";
import "react-toastify/dist/ReactToastify.css";
const defaultOptions = {
  position: "top-center",
  autoClose: 3000,
  hideProgressBar: true,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "colored",
  toastClassName: "w-[400px]",
};

export const showToast = (type, response) => {
  console.log(response, "fghgg");

  toast(response?.message || response, {
    icon: getToastIcon(type),
    ...defaultOptions,
  });
};

const getToastIcon = type => {
  switch (type) {
    case "success":
      return <CircleCheckBig size={18} className="text-green-500" />;
    case "error":
      return <CircleX size={18} className="text-red-500" />;
    case "warning":
      return <TriangleAlert size={18} className="text-yellow-500" />;
    default:
      return null;
  }
};

export const showSuccess = msg => showToast("success", msg);
export const showError = msg => showToast("error", msg);
export const showWarning = msg => showToast("warning", msg);
