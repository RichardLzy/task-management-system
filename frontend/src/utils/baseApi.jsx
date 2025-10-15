import axios from "axios";
import { getTokenLS, removeTokenLS } from "@/utils";
import appRouter from "@/router";

// Create custom Axios instance
const baseAPI = axios.create({
  // Note: If using Vite proxy, this should be baseURL: "/api"
  // Use full URL when requesting backend directly (ensure backend has CORS configured)
  baseURL: "/api",
  timeout: 5000,
  // headers: { 'Content-Type': 'application/json' }
});

// // Request interceptor - Add Token
// baseAPI.interceptors.request.use(
//   (config) => {
//     const token = getTokenLS();
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     // Errors before request is sent (e.g., parameter errors)
//     console.error("Request configuration error:", error.message);
//     return Promise.reject(new Error("Failed to prepare request, please check parameters"));
//   }
// );

// // Response interceptor - Handle responses and errors
// baseAPI.interceptors.response.use(
//   // Successful responses (2xx status codes)
//   (response) => {
//     return response.data; // Return data portion directly
//   },
//   // Error handling (non-2xx status codes or network errors)
//   (error) => {
//     // Critical fix: Check if error.response exists first
//     if (error.response) {
//       // 1. Response received but with abnormal status code (401, 404, 500, etc.)
//       console.error(`Request error [${error.response.status}]:`, error.response.data);
      
//       // Handle 401 Unauthorized (token expired or not logged in)
//       if (error.response.status === 401) {
//         removeTokenLS();
//         // Avoid duplicate redirects
//         if (!window.location.pathname.includes('/signin')) {
//           appRouter.navigate('/signin');
//           window.location.reload();
//         }
//         return Promise.reject(new Error("Login has expired, please log in again"));
//       }
      
//       // Other status code errors
//       return Promise.reject(new Error(
//         error.response.data?.message || `Request failed (${error.response.status})`
//       ));
//     } else if (error.request) {
//       // 2. Request sent but no response received (network error, timeout, CORS block)
//       console.error("Request sent but no response received:", error.message);
//       return Promise.reject(new Error("Network connection error, please check network or backend service"));
//     } else {
//       // 3. Error before request was sent (e.g., Axios configuration error)
//       console.error("Failed to initialize request:", error.message);
//       return Promise.reject(new Error("Failed to process request, please try again later"));
//     }
//   }
// );

export { baseAPI };
    