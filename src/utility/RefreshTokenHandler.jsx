import axios from "axios";
import { getCookie, setCookie } from "./Utils";
import Constants from "./Constants";

const RETRIESCOUNT = 1;

export const handleGetRefreshToken = async (maxRetries = RETRIESCOUNT) => {
  let attempt = 0;
  let isSuccess = false;

  const tryRefresh = async () => {
    try {
      const data = { refreshToken: getCookie("admin-refreshToken") };
      const response = await axios.post(
        `${Constants.BASE_URL}auth/refresh-token`,
        data,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (response?.data?.success && response?.data?.data?.refreshToken) {
        setCookie("admin-refreshToken", response.data.data.refreshToken);
        if (window.location.hostname === "localhost") {
          setCookie("admin-token", response.data.data.accessToken);
        }
        axios.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${response.data.data.accessToken}`;

        isSuccess = true;
      } else {
        throw new Error("Invalid refresh response");
      }
    } catch {
      if (attempt < maxRetries - 1) {
        attempt++;
        await tryRefresh();
      } else {
        // Fail after max retries
        isSuccess = false;
      }
    }
  };

  await tryRefresh();
  return isSuccess;
};
