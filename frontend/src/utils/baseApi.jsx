import axios from "axios";
import { getTokenLS, removeTokenLS } from "@/utils";
import appRouter from "@/router";

// Create a custom Axios instance.
const baseAPI = axios.create({
  baseURL:"/api", // Backend API base address (to be filled in, e.g. "https://api.example.com").
  timeout:5000 // Request timeout period (5 seconds).
})

// Request interceptor - handles logic before the request is sent.
baseAPI.interceptors.request.use(
  (config)=>{
    const token = getTokenLS()
    if(token){
      config.headers.Authorization = `Bearer ${token}` // Add the token to the request header (format required by the backend).
    }
    return config
  }, 
  (error) => {
    return Promise.reject(error)
  }
)
// Response interceptor - processes response data before it reaches the client.
baseAPI.interceptors.response.use(
  // For responses with status codes in the 2xx range.
  (response)=>{
    return response.data
  }, 
  // For responses with other status codes.
  (error) => {
    console.dir(error)
    // Monitor for 401 errors (token expiration, etc.).
    if(error.response.status === 401){
      removeTokenLS()
      appRouter.navigate('/signin')
      window.location.reload()
    }
    //
    return Promise.reject(error)
  }
)

export {baseAPI}