import axios from "axios";
import { getTokenLS } from "@/utils";

//
const request = axios.create({
  baseURL:"", // from backend
  timeout:5000
})

//
request.interceptors.request.use(
  (config)=>{
    const token = getTokenLS()
    if(token){
      config.headers.Authorization = `Bearer ${token}` // from backend
    }
    return config
  }, 
  (error) => {
    return Promise.reject(error)
  }
)
//
request.interceptors.response.use(
  (response)=>{
    return response.data
  }, 
  (error) => {
    return Promise.reject(error)
  }
)

export {request}