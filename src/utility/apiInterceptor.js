import axios from "axios";
import { getCookie, setCookie, removeCookie } from "./Utils";
import Constants from "./Constants";

let isRefreshing = false;
let refreshTokenPromise = null;
let failedQueue = [];
const UNAUTHORIZED = 401;
const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  failedQueue = [];
};

const axiosInstance = axios.create({
  baseURL: Constants.BASE_URL,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(config => {
  const token = getCookie("admin-token");
  if (token && window.location.hostname === "localhost") {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

const refreshTokenCall = async (retryCount = 0) => {
  const data = { refreshToken: getCookie("admin-refreshToken") };

  try {
    return await axios.post(`${Constants.BASE_URL}auth/refresh-token`, data, {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    });
  } catch (error) {
    if (error.response?.status === UNAUTHORIZED && retryCount < 1) {
      // retry once
      return refreshTokenCall(retryCount + 1);
    }
    throw error;
  }
};

axiosInstance.interceptors.response.use(
  response => response,
  error => {
    const originalRequest = error.config;
    if (
      error.response?.status === UNAUTHORIZED &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/auth/refresh-token")
    ) {
      originalRequest._retry = true;

      if (isRefreshing) {
        // Wait for ongoing refresh to finish
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          if (window.location.hostname === "localhost") {
            originalRequest.headers["Authorization"] = `Bearer ${token}`;
          }
          return axiosInstance(originalRequest);
        });
      }

      isRefreshing = true;
      refreshTokenPromise = refreshTokenCall();

      return refreshTokenPromise
        .then(resp => {
          if (resp?.data?.success && resp?.data?.data?.refreshToken) {
            const newAccessToken = resp?.data?.data?.accessToken;
            const newRefreshToken = resp?.data?.data?.refreshToken;
            if (window.location.hostname === "localhost") {
              setCookie("admin-token", newAccessToken);
            }
            setCookie("admin-refreshToken", newRefreshToken);

            if (window.location.hostname === "localhost") {
              axiosInstance.defaults.headers.common[
                "Authorization"
              ] = `Bearer ${newAccessToken}`;
              originalRequest.headers[
                "Authorization"
              ] = `Bearer ${newAccessToken}`;
            }

            processQueue(null, newAccessToken);

            return axiosInstance(originalRequest);
          } else {
            if (window.showSessionOutModal) {
              window.onSessionTimeoutConfirm = () => {
                removeCookie("admin-token");
                removeCookie("admin-refreshToken");
                processQueue(error, null);
                window.location.href = "/login";
              };
              window.showSessionOutModal();
            }
            return Promise.reject(error);
          }
        })
        .catch(err => {
          if (window.showSessionOutModal) {
            window.onSessionTimeoutConfirm = () => {
              removeCookie("admin-token");
              removeCookie("admin-refreshToken");
              processQueue(err, null);
              window.location.href = "/login";
            };
            window.showSessionOutModal();
          }
          return Promise.reject(err);
        })
        .finally(() => {
          isRefreshing = false;
          refreshTokenPromise = null;
        });
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
