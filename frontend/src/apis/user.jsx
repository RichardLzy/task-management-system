// Put user related requests

import { baseAPI } from "@/utils"

// Login request.
export function loginAPI(formdata){
  return baseAPI({
    url:'/authorizations',
    method:'POST',
    data: formdata
  })
}
// Get user information.
export function getProfileAPI(){
  return baseAPI({
    url:'/user/profile',
    method:'GET',
  })
}
