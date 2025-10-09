// Put user related requests

import { baseAPI } from "@/utils"

// Login request.
export function loginAPI(formdata){
  return baseAPI({
    url:'/accounts',
    method:'POST',
    data: formdata
  })
}
// Get user information.
export function getProfileAPI(){
  return baseAPI({
    url:'/accounts',
    method:'GET',
  })
}
