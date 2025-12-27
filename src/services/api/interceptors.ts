import {
  AxiosError,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
} from "axios";
import { toast } from "react-toastify";
import type { LaravelResponse } from "./types/LaravelResponse";



export const handlelogout = () => {
  if (window.location.pathname === "/login") return;
  localStorage.removeItem("access_token");
  localStorage.removeItem("user");
  window.location.href = "/login";
};

export const requestHandler = (config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem("access_token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

// Suuccess htttp
export const responseHandler = (response: AxiosResponse) => response;

// error htttp
export const errorHandler = (error: AxiosError) => {
  const status = error.response?.status;

 
  // error message
  const data = error.response?.data as LaravelResponse;
  const serverMessage = data?.message;

  switch (status) {
    
    case 401:
      if (window.location.pathname !== "/login") {
        toast.error(serverMessage || "Session expired Please login again.");
        handlelogout();
      }
      break;

    case 403:
      toast.warning(serverMessage || "Forbidden: You don't have permission.");
      break;

    case 422:
      break;

    case 429:
      toast.error("Too many requests. Please wait a moment.");
      break;

    case 500:
      toast.error("Internal Server Error. Please try again later.");
      break;

    default:
      if (!status) {
        toast.error("Network error. Check your internet connection.");
      }
  }

  return Promise.reject(error);
};
