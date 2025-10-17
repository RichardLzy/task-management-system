// Put user related requests

import { baseAPI } from "@/utils"

// Register request
export function registerAPI(formdata) {
  return baseAPI({
    url: '/accounts',
    method: 'POST',
    data: formdata
  });
}
// // Login request.
// export function loginAPI(formdata){
//   return baseAPI({
//     url:'/accounts',
//     method:'POST',
//     data: formdata
//   })
// }
// Get user information.
export function getAccountsAPI(){
  return baseAPI({
    url:'/accounts',
    method:'GET',
  })
}
