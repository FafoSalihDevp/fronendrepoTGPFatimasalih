// import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
// import { toast } from "react-toastify";

// const Api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api",
//   timeout: 10000,
//   headers: {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//   },
// });

// const logoutAndRedirect = () => {

//   if (window.location.pathname === "/login") return;

//   localStorage.removeItem("access_token");
//   localStorage.removeItem("user");
//   window.location.href = "/login";
// };

// Api.interceptors.request.use(
//   (config: InternalAxiosRequestConfig) => {
//     const token = localStorage.getItem("access_token");
//     if (token && config.headers) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// Api.interceptors.response.use(
//   (response) => response,
//   (error: AxiosError) => {
//     const status = error.response?.status;

//     switch (status) {
//       case 401:
//         if (window.location.pathname !== "/login") {
//           toast.error("Session expired. Please login again.");
//           logoutAndRedirect();
//         }
//         break;
//       case 403:
//         toast.warning("You don't have permission to perform this action.");
//         break;
//       case 422:
//         // تركناها فارغة لتعود للـ catch في صفحة Login وتظهر الخطأ هناك
//         break;
//       case 429:
//         toast.error("Too many requests. Please try again later.");
//         break;
//       case 500:
//         toast.error("Server error. We are working on it.");
//         break;
//       default:
//         if (!status) {
//           toast.error("Network error. Please check your connection.");
//         }
//     }

//     return Promise.reject(error);
//   }
// );

// export default Api;
