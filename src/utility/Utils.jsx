/* eslint-disable */
import Cookie from "cookie-universal";
import { showError, showSuccess } from "../components/UI/toastUtils";
import ApiCall from "./ApiCall";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

const cookies = Cookie();
const numberTen = 10;
const NUMBER = -2;
export const formatDateTime = (isoString, mode) => {
  if (!isoString) return "-";
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "-";

  const options =
    mode === "no_time"
      ? {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }
      : {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        };

  return date
    .toLocaleString("en-GB", options)
    .replace(",", "")
    .replace(/\b(am|pm)\b/gi, match => match.toUpperCase()); // force AM/PM uppercase
};

export const formatDate = isoString => {
  const date = new Date(isoString);
  const number2 = 2;
  const day = String(date.getDate()).padStart(number2, "0");
  const month = String(date.getMonth() + 1).padStart(number2, "0"); // months are 0-indexed
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};
export const formatDateTimeInHyphen = dateString => {
  return dayjs(dateString).format("YYYY-MM-DD HH:mm");
};

export const formatDateTimeClassic = dateString => {
  if (!dateString) return "-";

  dayjs.extend(utc);
  dayjs.extend(timezone);

  return dayjs(dateString).tz("Asia/Kolkata").format("DD-MM-YYYY @ hh:mm A");
};

export const formatDateInIST = dateString => {
  if (!dateString) return "-";

  return dayjs(dateString).tz("Asia/Kolkata").format("DD-MM-YYYY");
};

export const formatTimeInIST = dateString => {
  if (!dateString) return "-";

  return dayjs(dateString).tz("Asia/Kolkata").format("hh:mm A");
};

export const DateTimeformat = dateString => {
  return dayjs(dateString).format("YYYY-MM-DD");
};

export const setCookie = (key, responseData) => {
  cookies.set(key, responseData, {
    path: "/",
  });
};

export const getCookie = key => cookies.get(key);

export const removeCookie = key => cookies.remove(key, { path: "/" });

export const removeUnderScore = text => {
  if (!text) {
    return "";
  }
  return text
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .replace(
      /\w\S*/g,
      w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
    );
};
// stringUtils.js
export const formatStatusCapitalBeforeUnderscore = status => {
  const UNDERSCOREINDEX = -1;
  if (!status || typeof status !== "string") {
    return "";
  }
  const underscoreIndex = status.indexOf("_");
  if (underscoreIndex === UNDERSCOREINDEX) {
    // No underscore - return as is
    return status;
  }

  // Capitalize the text before the underscore
  const beforeUnderscore = status.slice(0, underscoreIndex).toUpperCase();
  // Keep the rest of the string after underscore as-is (without the underscore)
  const afterUnderscore = status.slice(underscoreIndex + 1);

  return `${beforeUnderscore} ${afterUnderscore}`; // beforeUnderscore + " " + afterUnderscore;
};
export const passwordValidator = value => {
  const minLength = 8;

  if (!value) {
    return { valid: false, error: "Password is required" };
  }
  if (value.length < minLength) {
    return { valid: false, error: "Password must be at least 8 characters" };
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
    return {
      valid: false,
      error: "Password should contain at least one special character",
    };
  }
  if (!/\d/.test(value)) {
    return {
      valid: false,
      error: "Password should contain at least one digit",
    };
  }
  if (!/[A-Z]/.test(value)) {
    return {
      valid: false,
      error: "Password should contain at least one uppercase letter",
    };
  }
  if (!/[a-z]/.test(value)) {
    return {
      valid: false,
      error: "Password should contain at least one lowercase letter",
    };
  }

  return { valid: true, error: null };
};

export function toISOString(inputDate) {
  if (!inputDate) {
    return null;
  }

  const date = new Date(inputDate);
  return isNaN(date.getTime()) ? null : date.toISOString();
}
export const localStorageGetItem = key => {
  return JSON.parse(localStorage.getItem(key));
};
export const uploadFile = ({
  onStart,
  onSuccess,
  onError,
  allowedTypes = ["image/jpeg", "image/jpg", "image/png", "application/pdf"],
  extraFields = {},
}) => {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf,image/*";

    input.onchange = async event => {
      const file = event.target.files[0];
      if (!file) {
        return reject("No file selected");
      }

      if (onStart) {
        onStart(true);
      }

      // Validate file type
      if (!allowedTypes.includes(file.type.toLowerCase())) {
        const errMsg = "Please upload a valid file";
        showError(errMsg);
        if (onError) {
          onError(errMsg);
        }
        if (onStart) {
          onStart(false);
        }
        return reject(errMsg);
      }

      const formData = new FormData();
      formData.append("file", file);

      // Extra fields
      Object.entries(extraFields).forEach(([key, value]) => {
        formData.append(key, value);
      });

      ApiCall.upload(
        `file-upload`,
        formData,
        progress => {
          console.log("Upload progress:", progress);
        },
        response => {
          console.log("Upload response:", response);

          if (response?.success) {
            showSuccess(
              response?.message || `${file.name} uploaded successfully`
            );
            if (onSuccess) {
              onSuccess(response.data, file, false);
            }
            resolve(response.data);
          } else {
            const errMsg = response?.message || "Upload failed";
            showError(errMsg);
            if (onError) {
              onError(errMsg);
            }
            reject(errMsg);
          }
        }
      );
    };

    input.click();
  });
};

// export const RCUuploadFile = ({
//   onStart,
//   onSuccess,
//   onError,
//   stopLoader,
//   onLoader,
//   allowedTypes = ["image/jpeg", "image/jpg", "image/png","pdf"],
//   extraFields = {},
// }) => {
//   return new Promise((resolve, reject) => {
//     const MAX_FILE_SIZE = 2 * 1024 * 1024;

//     const input = document.createElement("input");
//     input.type = "file";
//     input.accept = ".png,.jpg,.jpeg";

//     input.onchange = async (event) => {
//       const file = event.target.files?.[0];

//       if (!file) {
//         stopLoader?.();
//         onError?.("No file selected");
//         return reject("No file selected");
//       }
//       onLoader();

//       if (file.size > MAX_FILE_SIZE) {
//         showError("File size must be less than or equal to 2 MB");
//         stopLoader?.();
//         onError?.("File size exceeded");
//         return reject("File size exceeded");
//       }

//       if (!allowedTypes.includes(file.type.toLowerCase())) {
//         const errMsg = "Please upload a valid PNG or JPG image";
//         showError(errMsg);
//         stopLoader?.();
//         onError?.(errMsg);
//         return reject(errMsg);
//       }

//       onStart?.(true);

//       const formData = new FormData();
//       formData.append("file", file);

//       Object.entries(extraFields).forEach(([key, value]) => {
//         formData.append(key, value);
//       });

//       ApiCall.upload(
//         "file-upload",
//         formData,
//         () => {},
//         (response) => {
//           if (response?.success) {
//             showSuccess(response?.message || "Uploaded successfully");
//             onSuccess?.(response.data, file, false);
//             resolve(response.data);
//           } else {
//             const errMsg = response?.message || "Upload failed";
//             showError(errMsg);
//             stopLoader?.();
//             onError?.(errMsg);
//             reject(errMsg);
//           }
//         },
//       );
//     };

//     input.click();
//   });
// };

export const RCUuploadFile = ({
  onStart,
  onSuccess,
  onError,
  stopLoader,
  onLoader,
  allowedTypes = ["image/jpeg", "image/jpg", "image/png", "application/pdf"],
  extraFields = {},
}) => {
  return new Promise((resolve, reject) => {
    const MAX_FILE_SIZE = 2 * 1024 * 1024;

    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".png,.jpg,.jpeg,.pdf"; // ✅ allow PDF

    input.onchange = async event => {
      const file = event.target.files?.[0];

      if (!file) {
        stopLoader?.();
        onError?.("No file selected");
        return reject("No file selected");
      }

      onLoader?.();

      if (file.size > MAX_FILE_SIZE) {
        const errMsg = "File size must be less than or equal to 2 MB";
        showError(errMsg);
        stopLoader?.();
        onError?.(errMsg);
        return reject(errMsg);
      }

      // ✅ MIME type validation
      if (!allowedTypes.includes(file.type)) {
        const errMsg = "Please upload a valid PNG, JPG or PDF file";
        showError(errMsg);
        stopLoader?.();
        onError?.(errMsg);
        return reject(errMsg);
      }

      onStart?.(true);

      const formData = new FormData();
      formData.append("file", file);

      Object.entries(extraFields).forEach(([key, value]) => {
        formData.append(key, value);
      });

      ApiCall.upload(
        "file-upload",
        formData,
        () => {},
        response => {
          if (response?.success) {
            showSuccess(response?.message || "Uploaded successfully");
            onSuccess?.(response.data, file, false);
            resolve(response.data);
          } else {
            const errMsg = response?.message || "Upload failed";
            showError(errMsg);
            stopLoader?.();
            onError?.(errMsg);
            reject(errMsg);
          }
        }
      );
    };

    input.click();
  });
};

export const handleViewFile = fileInfo => {
  const data = {
    key: fileInfo,
  };
  ApiCall.post(`file-view`, data, response => {
    if (response?.success) {
      window.open(
        response?.data?.presignedUrl,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      showError(response?.message);
    }
  });
};
export const isAllEmpty = data => {
  const isAllEmpty =
    !Array.isArray(data) ||
    data.length === 0 ||
    (data.length === 1 &&
      Object.values(data[0]).every(
        val => val === "" || val === undefined || val === null
      ));
  return isAllEmpty;
};
export const handleBackClick = (navigate, MAGICNUMBER1) => {
  return navigate(MAGICNUMBER1);
};
export const htmlEntityToHex = html => {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent;
};
export const shouldShowPagination = (data, page) => {
  // alert(JSON.stringify(data));
  if (data === undefined && page === 1) {
    return false;
  } else if (data?.length === 0 && page === 1) {
    return false;
  } else if (data?.length < numberTen && page === 1) {
    return false;
  } else if (data?.length < numberTen && page > 1) {
    return true;
  } else {
    return true;
  }
};

export const getStatusDetails = (status, from) => {
  console.log(status);

  const baseClasses = "capitalize font-medium";
  const normalizedStatus = status?.toLowerCase();

  // Mapping of status to class fragments
  const statusClassMap = {
    initiated: "text-blue",
    in_progress: "text-blue",
    completed:
      "border text-center  text-green border-green-border bg-green-bg flex item-center justify-center rounded-md py-0.5 px-2",
    submitted:
      "border text-center  text-blue border-blue-border bg-blue-bg flex item-center justify-center rounded-md py-0.5 px-2",
    active:
      "border text-center  text-green border-green-border bg-green-bg flex item-center justify-center rounded-md py-0.5 px-2",
    approved:
      "border text-center  text-green border-green-border bg-green-bg flex item-center justify-center rounded-md py-0.5 px-2",
    approve:
      "border text-center  text-green border-green-border bg-green-bg flex item-center justify-center rounded-md py-0.5 px-2",
    low: "border text-center w-20 text-orange border-orange-border bg-orange-bg flex item-center justify-center rounded-md py-0.5 px-2",
    blocked:
      "border text-center  text-grey border-grey-border bg-grey-bg flex item-center justify-center rounded-md py-0.5 px-2",
    deactive:
      "border text-center  text-grey border-grey-border bg-grey-bg flex item-center justify-center rounded-md py-0.5 px-2",
    reupload:
      "border text-center  text-blue border-blue-border bg-blue-bg flex item-center justify-center rounded-md py-0.5 px-2",
    pending:
      "border text-center  text-orange border-orange-border bg-orange-bg rounded-md py-0.5",
    medium:
      "border text-center  text-blue border-blue-border bg-blue-bg flex item-center justify-center rounded-md py-0.5 px-2",
    rejected:
      "border text-center text-red border-red-border bg-red-bg flex item-center justify-center rounded-md py-0.5 px-2",
  };

  const defaultClass =
    "border text-center text-orange border-orange-border bg-orange-bg rounded-md py-0.5";

  let classes = statusClassMap[normalizedStatus] || defaultClass;

  if (
    ["initiated", "in_progress"].includes(normalizedStatus) &&
    from === "details"
  ) {
    classes += " text-sm";
  }

  classes += ` ${baseClasses}`;

  return {
    className: classes,
    text: status || "-",
  };
};

export const restrictInputValue = (fieldName, value) => {
  console.log(fieldName);

  const noSpecialFields = ["legalName", "tradeName", "description", "address"];

  // Allows alphanumeric, space, and these specific special characters:
  // . , - _ ( ) [ ] { } / \ & @ ' " : ; ! ? # % + = * ^
  const customAllowedChars = /[^\w\s.,\-_()[\]{}/\\&@'":;!?#%+=*^]/g;

  const config = {
    "phone.number": { mode: "number", max: 10 },
    "client.name": { mode: "alpha", max: 100 },
    legalName: { mode: "custom", customPattern: customAllowedChars, max: 150 },
    name: { mode: "alpha", max: 100 },
    email: { mode: "email", max: 100 },
    reason: { mode: "custom", customPattern: customAllowedChars, max: 500 },
    tradeName: { mode: "custom", customPattern: customAllowedChars, max: 150 },
    description: {
      mode: "custom",
      customPattern: customAllowedChars,
      max: 500,
    },
    address: { max: 500, customPattern: customAllowedChars, mode: "custom" },
    "authorizedSignatory.email": { mode: "email", max: 100 },
    "authorizedSignatory.phone.number": { mode: "number", max: 10 },
    "authorizedSignatory.name": { mode: "alpha", max: 100 },
    website: { max: 100, mode: "website" },
    websiteUrl: { max: 100, mode: "website" },
  };

  noSpecialFields.forEach(
    field =>
      (config[field] = {
        ...config[field],
        mode: config[field]?.mode || "noSpecial",
        customPattern: customAllowedChars,
      })
  );

  const { mode, max, customPattern } = config[fieldName] || {};

  let newValue = value || "";

  switch (mode) {
    case "number":
      newValue = newValue.replace(/\D/g, "");
      break;

    case "alpha":
      newValue = newValue.replace(/[^a-zA-Z ]/g, "").replace(/^\s+/, "");
      break;

    case "noSpecial":
      newValue = newValue.replace(/[^a-zA-Z0-9 ]/g, "").replace(/^\s+/, "");
      break;

    case "email":
      newValue = newValue.replace(/\s/g, "").toLowerCase();
      break;

    case "website":
      newValue = newValue.replace(/\s/g, "").toLowerCase();
      break;

    case "custom":
      if (customPattern) {
        newValue = newValue.replace(customPattern, "");
      }
      break;

    default:
      break;
  }

  if (max) {
    newValue = newValue.slice(0, max);
  }

  return newValue;
};

export const makeSafeKey = label =>
  label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/gi, "_");
export const blockInvalidNumberKeys = e => {
  if (["e", "E", "+", "-", "."].includes(e.key)) {
    e.preventDefault();
  }
};
export const handleDecimal = e => {
  if (e.key === ".") {
    if (e.target.value.includes(".")) {
      e.preventDefault();
    }
  }
};
export const extractLastPart = path => {
  const fileName = path.split("/").pop();
  return fileName;
};

export const getStatusDetailsNonWidth = (status, from) => {
  const baseClasses = "capitalize font-medium";
  const normalizedStatus = status?.toLowerCase();

  // Mapping of status to class fragments
  const statusClassMap = {
    initiated: "text-blue",
    in_progress: "text-blue",
    completed:
      "border text-center text-green border-green-border bg-green-bg flex item-center justify-center rounded-md py-0.5 px-2",
    submitted:
      "border text-center text-blue border-blue-border bg-blue-bg flex item-center justify-center rounded-md py-0.5 px-2",
    active:
      "border text-center text-green border-green-border bg-green-bg flex item-center justify-center rounded-md py-0.5 px-2",
    approved:
      "border text-center text-green border-green-border bg-green-bg flex item-center justify-center rounded-md py-0.5 px-2",
    approve:
      "border text-center text-green border-green-border bg-green-bg flex item-center justify-center rounded-md py-0.5 px-2",
    low: "border text-center text-orange border-orange-border bg-orange-bg flex item-center justify-center rounded-md py-0.5 px-2",
    blocked:
      "border text-center  text-grey border-grey-border bg-grey-bg flex item-center justify-center rounded-md py-0.5 px-2",
    deactive:
      "border text-center  text-blue border-blue-border bg-blue-bg flex item-center justify-center rounded-md py-0.5 px-2",
    reupload:
      "border text-center text-blue border-blue-border bg-blue-bg flex item-center justify-center rounded-md py-0.5 px-2",
    pending:
      "border text-center text-orange border-orange-border bg-orange-bg rounded-md py-0.5 px-2",
    medium:
      "border text-center  text-blue border-blue-border bg-blue-bg flex item-center justify-center rounded-md py-0.5 px-2",
    rejected:
      "border text-center text-red border-red-border bg-red-bg flex item-center justify-center rounded-md py-0.5 px-2",
  };

  const defaultClass =
    "border text-center text-orange border-orange-border bg-orange-bg rounded-md py-0.5 px-2";

  let classes = statusClassMap[normalizedStatus] || defaultClass;

  if (
    ["initiated", "in_progress"].includes(normalizedStatus) &&
    from === "details"
  ) {
    classes += " text-sm";
  }

  classes += ` ${baseClasses}`;

  return {
    className: classes,
    text: status || "-",
  };
};

export const getStatus = (status, from) => {
  console.log(status);

  const baseClasses = "capitalize font-medium text-[15px]";
  const normalizedStatus = status?.toLowerCase();

  // Mapping of status to class fragments
  const statusClassMap = {
    initiated: "text-blue",
    in_progress: "text-blue",
    completed: "text-green",
    valid: "text-green",
    submitted: "text-green",
    active: "text-green",
    approved: "text-green",
    approve: "text-green",
    low: "text-orange",
    blocked: "text-grey",
    deactive: "text-blue",
    pending: "text-orange",
    medium: "text-blue",
    reupload: "text-blue",
    rejected: "text-red",
    invalid: "text-red",
  };

  const defaultClass = "text-orange";

  let classes = statusClassMap[normalizedStatus] || defaultClass;

  if (
    ["initiated", "in_progress"].includes(normalizedStatus) &&
    from === "details"
  ) {
    classes += "text-[15px]";
  }

  classes += ` ${baseClasses}`;

  return {
    className: classes,
    text: status || "-",
  };
};

export function formatStatusName(status) {
  if (!status) {
    return "";
  }

  if (status.toLowerCase() === "approved") {
    return "Approved";
  }

  if (
    status.toLowerCase().endsWith("ed") &&
    status.toLowerCase() !== "approved"
  ) {
    const base = status.slice(0, NUMBER);
    return base.charAt(0).toUpperCase() + base.slice(1);
  }

  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function formatToReadableDate(isoString) {
  return new Date(isoString).toLocaleString("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function isAbbreviation(segment) {
  return /^[A-Z]{2,3}$/i.test(segment); // only 2-3 letter abbreviations
}
export const capitalizeFirstLetter = str => {
  const trimmedStr = str?.trim();

  return trimmedStr?.charAt(0)?.toUpperCase() + trimmedStr?.slice(1);
};

export function formatBreadcrumbLabel(segment) {
  return removeUnderScore(segment)
    .split("-")
    .map(word =>
      isAbbreviation(word) ? word.toUpperCase() : capitalizeFirstLetter(word)
    )
    .join(" ");
}
export const caseViewReportDate = dateString => {
  return dayjs(dateString).format("DD MMM YYYY hh:mm A");
};

export const hasWritePermission = id => {
  const userDetailsString = localStorage.getItem("userDetails");

  let userDetails = null;
  let menuDetails = [];
  try {
    userDetails = JSON.parse(userDetailsString);
    menuDetails = userDetails?.menuDetails || [];
  } catch {
    menuDetails = [];
  }
  console.log(menuDetails, "menuDetails");
  for (const menu of menuDetails) {
    if (menu.childMenus) {
      for (const child of menu.childMenus) {
        if (child?.id?.trim() === id?.trim()) {
          console.log(!!child.permissions?.write, child?.menuName);
          return !!child.permissions?.write;
        }
      }
    }
  }

  return false;
};
export const hasReadPermission = id => {
  const userDetailsString = localStorage.getItem("userDetails");
  let userDetails = null;
  let menuDetails = [];

  try {
    userDetails = JSON.parse(userDetailsString);
    menuDetails = userDetails?.menuDetails || [];
  } catch {
    menuDetails = [];
  }

  for (const menu of menuDetails) {
    if (menu.childMenus) {
      for (const child of menu.childMenus) {
        if (child?.id?.trim() === id?.trim()) {
          return !!child.permissions?.read;
        }
      }
    }
  }
  return false;
};

export const removeEmptyStrings = obj => {
  if (obj == null || typeof obj !== "object") {
    return obj;
  } // primitives pass through [web:12][web:9]
  const cleaned = {};
  for (const [k, v] of Object.entries(obj)) {
    // iterate keys safely [web:12]
    if (v != null && typeof v === "object") {
      const nested = removeEmptyStrings(v); // recurse [web:12][web:9]
      // Only keep nested object if it still has keys after cleaning [web:12][web:4]
      if (Object.keys(nested).length) {
        cleaned[k] = nested;
      } // prune empties [web:12]
    } else if (v !== "") {
      // Common condition: drop only empty string values; keep 0, false, null as-is [web:4]
      cleaned[k] = v; // retain non-empty values [web:4]
    }
  }
  return cleaned;
};

export const formatCustomDateTime = input => {
  if (!input) {
    return "-";
  }

  // Ensure it's a string
  const inputStr = input.toString();

  if (inputStr.length !== 12) {
    console.log("Invalid input length:", inputStr);
    return "-";
  }

  const year = inputStr.slice(0, 4);
  const month = inputStr.slice(4, 6);
  const day = inputStr.slice(6, 8);
  const hour = inputStr.slice(8, 10);
  const minute = inputStr.slice(10, 12);

  const date = new Date(`${year}-${month}-${day}T${hour}:${minute}:00Z`);

  if (isNaN(date.getTime())) {
    console.log("Invalid date:", date);
    return "-";
  }

  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");

  let hrs = date.getHours();
  const mins = String(date.getMinutes()).padStart(2, "0");
  const ampm = hrs >= 12 ? "PM" : "AM";
  hrs = hrs % 12 || 12;

  const formattedTime = `${hrs}:${mins} ${ampm}`;

  return `${y}/${m}/${d} ${formattedTime}`;
};

// conirm password validation
export const validatePassword = newPassword => {
  const validationRules = [
    { regex: /.{8,}/, message: "Password must be at least 8 characters long" },
    {
      regex: /[A-Z]/,
      message: "Password must contain at least one uppercase letter",
    },
    {
      regex: /[a-z]/,
      message: "Password must contain at least one lowercase letter",
    },
    { regex: /\d/, message: "Password must contain at least one number" },
    {
      regex: /[!@#$_%^&*?<>.,(){}-]/,
      message: "Password must contain at least one special character",
    },
  ];
  return validationRules.map(rule => ({
    message: rule.message,
    isValid: rule.regex.test(newPassword),
  }));
};

export const restrictedPattern = /<.*?>|on\w+=|javascript:/gi;

export const badgeColor = color => {
  console.log(color);
  const map = {
    orange: { text: "Pending", color: "#F59E0B" },
    yellow: { text: "Pending", color: "#F59E0B" },
    green: { text: "Completed", color: "#10B981" },
    red: { text: "Rejected", color: "#EF4444" },
    blue: { text: "Inprogress", color: "#3B82F6" },
  };

  return map[color] || null;
};
export const snakeToCamel = str =>
  str.replace(/([-_][a-z])/g, group =>
    group.toUpperCase().replace("-", "").replace("_", "")
  );
export const removeUnderscores = str => str.replace(/_/g, "");

export const usePresignedImageUrl = (filePath, enabled) => {
  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!enabled || !filePath) return;

    setLoading(true);
    setUrl(null);

    ApiCall.post("file-view", { key: filePath }, response => {
      if (response?.success && response?.data?.presignedUrl) {
        setUrl(response.data.presignedUrl);
      }
      setLoading(false);
    });
  }, [filePath, enabled]);

  return { url, loading };
};

export const getLabelName = name => {
  if (!name) return;
  const initials = name
    .split(" ")
    .map(word => word[0])
    .join("")
    .toUpperCase();
  return initials;
};
export const buildBOPatchPayload = boAnswers => {
  return {
    status: "completed",
    answers: Object.values(boAnswers)
      .filter(q => q.value !== q.baselineValue && q.value?.trim() !== "")
      .map(q => ({
        questionId: q.questionId,
        backOfficeAnswer: {
          value: q.value,
        },
      })),
  };
};
export const formatStatusLabel = (label = "") => {
  if (label.includes(" ")) return label;

  return label
    .split("_")
    .map(word => {
      if (word.length <= 2) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
};

export function formatName(name) {
  if (!name) return "";

  const words = name.split("_"); // split by underscore
  return words
    .map(
      (word, index) =>
        index === 0
          ? word.toUpperCase() // first word fully uppercase
          : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() // capitalize first letter only
    )
    .join(" "); // join back with space
}

export const STATUS_TEXT_COLOR = {
  rejected: "#C10007",
  escalated: "#C10007",
  bo_escalated: "#C10007",
  pending: "#CA3500",
  pending_at_qc: "#CA3500",
  bo_pending: "#CA3500",
  pending_at_bo: "#CA3500",
  qc_submitted: "#1D4ED8",
  inprogress: "#1447E6",
  fa_inprogress: "#1447E6",
  fa_assigned: "#1447E6",
  fa_submitted: "#1447E6",
  initiated: "#116A9C",
  bo_submitted: "#116A9C",
  default: "#338A38",
  report_generated: "#00786F",
  view_bo_remarks: "#5C48DD",
};

export const formatLabel = value =>
  value ? value.replace(/_/g, " ").toLowerCase() : "-";

export const TableStatusPill = ({ label }) => {
  const key = label?.toLowerCase();
  const color = STATUS_TEXT_COLOR[key] || STATUS_TEXT_COLOR.default;

  return React.createElement(
    "span",
    {
      className: "text-sm font-medium capitalize",
      style: { color },
    },
    formatStatusLabel(label)
  );
};

const statusMap = {
  pending: "#F2A41C",
  completed: "#008236",
  positive: "#008236",
  inprogress: "#1447E6",
  reffered: "#1447E6",
  submitted: "#338A38",
  escalated: "#FF0000",
  checked: "#338A38",
};

export const RcuStatus = status => {
  if (!status) return "#000000";

  const normalized = status.toString().trim().toLowerCase();

  return statusMap[normalized] || "#000000";
};

export const maskNumber = mask => {
  if (!mask) return "-";
  const lastFour = mask.slice(-4);
  return `xxxx xxxx ${lastFour}`;
};

export const maskAfterFirstFour = (val = "") =>
  val.length > 4 ? val.slice(0, 4) + "*".repeat(val.length - 4) : val;

export const truncateText = (text = "", maxLength = 30) => {
  if (typeof text !== "string") return "";
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};

export const getFormattedMonth = (receiveDate, timezone = "Asia/Kolkata") => {
  if (!receiveDate) return "-";

  const date = new Date(receiveDate);

  const month = date.toLocaleString("en-US", {
    month: "short",
    timeZone: timezone,
  });

  const year = date.toLocaleString("en-US", {
    year: "2-digit",
    timeZone: timezone,
  });

  return `${month}-${year}`;
};

export const priorityColorMap = {
  red: "#FFE5E6",
  green: "#D8F7E8",
  null: "#D8F7E8",
  orange: "#FFECDC", // f3dcc1 - dark , FFF7ED - light

  // red: '#fff7f6',
  // green: '#edfcf7',
  // null: '#edfcf7',
  // orange: '#fcf3e7', // f3dcc1 - dark , FFF7ED - light
};

// Data validation for date to check if it's today or in the future
export const isTodayOrFuture = date => {
  return !dayjs(date).isBefore(dayjs(), "day");
};

export const handleRedirect = url => {
  window.open(url, "_blank");
};
