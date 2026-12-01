import React from "react";
import axiosInstance from "./apiInterceptor";
import Constants from "./Constants";

// import { getCookie, removeCookie } from "./Utils";

const GETSWITCH = 0;
const POSTSWITCH = 1;
const PUTSWITCH = 2;
const PATCHSWITCH = 3;
const DELETESWITCH = 4;
const MAGICNUMBER_100 = 100;
const BADGATEWAY = 502;
const FORBIDDEN = 403;
const NOTFOUND = 404;
const ERROR = 422;
const MANYREQUESTS = 429;
class ApiCall extends React.Component {
  // Handles errors not covered by interceptors
  handleAuthorization = (callback, error) => {
    if (error?.response?.status === ERROR) {
      callback(error?.response?.data);
    } else if (error?.response?.status === MANYREQUESTS) {
      callback(error?.response);
    } else if (error?.response?.status === BADGATEWAY) {
      window.location.href = "/bad-gateway";
    } else if (error?.response?.status === FORBIDDEN) {
      window.location.href = "/access-forbidden";
    } else if (error?.response?.status === NOTFOUND) {
      window.location.href = "/not-found";
    } else {
      callback(error?.response?.data);
    }
  };

  get(url, callback) {
    this.createInstance(url, null, GETSWITCH)
      .then(result => callback(result.data))
      .catch(error => {
        this.handleAuthorization(callback, error, url, null, GETSWITCH);
      });
  }

  post(url, data, callback) {
    this.createInstance(url, data, POSTSWITCH)
      .then(result => callback(result.data))
      .catch(error => {
        this.handleAuthorization(callback, error, url, data, POSTSWITCH);
      });
  }

  put(url, data, callback) {
    this.createInstance(url, data, PUTSWITCH)
      .then(result => callback(result.data))
      .catch(error => {
        this.handleAuthorization(callback, error, url, data, PUTSWITCH);
      });
  }

  patch(url, data, callback) {
    this.createInstance(url, data, PATCHSWITCH)
      .then(result => callback(result.data))
      .catch(error => {
        this.handleAuthorization(callback, error, url, data, PATCHSWITCH);
      });
  }

  delete(url, data, callback) {
    this.createInstance(url, data, DELETESWITCH)
      .then(result => callback(result.data))
      .catch(error => {
        this.handleAuthorization(callback, error, url, data, DELETESWITCH);
      });
  }

  createInstance(append, data, type) {
    const url = Constants.BASE_URL + append;
    switch (type) {
      case GETSWITCH:
        return axiosInstance.get(url);
      case POSTSWITCH:
        return axiosInstance.post(url, data);
      case PUTSWITCH:
        return axiosInstance.put(url, data);
      case PATCHSWITCH:
        return axiosInstance.patch(url, data);
      default:
        return axiosInstance.delete(url, { data });
    }
  }

  upload(url, formData, progressCallback, completionCallback) {
    const config = {
      onUploadProgress: progressEvent => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * MAGICNUMBER_100) / progressEvent.total
        );
        if (progressCallback) {
          progressCallback(percentCompleted);
        }
      },
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    axiosInstance
      .post(url, formData, config)
      .then(response => {
        if (completionCallback) {
          completionCallback(response.data);
        }
      })
      .catch(error => {
        this.handleAuthorization(
          completionCallback,
          error,
          url,
          formData,
          POSTSWITCH
        );
      });
  }

  render() {
    return null;
  }
}

export default new ApiCall();
