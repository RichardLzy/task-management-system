// Put user related requests

import { baseAPI } from "@/utils"

// Register request (新增注册接口封装)
export function registerAPI(formdata) {
  return baseAPI({
    url: '/account',  // 对应后端注册接口地址
    method: 'POST',
    data: formdata
  });
}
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
