import { createSlice } from "@reduxjs/toolkit";
import { setUserInfoLS,  getUserInfoLS,  removeUserInfoLS } from "@/utils";
import { getAccountsAPI } from "@/apis/user";
import { message } from "antd";

// Create a Redux slice for managing user-related state (token and user information)
const userSlice = createSlice({
  name:"user-slice",
  initialState:{
    userInfo: getUserInfoLS() || {},
  },
  reducers:{
    setUserInfo (state, action){
      state.userInfo = action.payload
      setUserInfoLS(action.payload)
    },
    clearUserInfo (state){
      state.userInfo={}
      removeUserInfoLS()
    },
  }
})

const {setUserInfo, clearUserInfo} = userSlice.actions
const userSliceReducer = userSlice.reducer

// Async action creator to handle user login
const fetchLogin = (loginForm) => {
  return async (dispatch) => {
    try {
      const res = await getAccountsAPI();
      const accounts = res.data
      // console.log(accounts)
      // console.log(loginForm) // {email: '123@123.123', password: '123', remember: true}
      if (!Array.isArray(accounts)) {
        throw new Error("Error: accounts should be an array");
      }    
      const matchedAccount = accounts.find(
        (acc) => acc.acc_email === loginForm.email 
      );
      // console.log(matchedAccount) // {acc_id: 3, acc_fname: 'test_fname', acc_lname: 'test_lname', acc_email: '123@123.123', acc_password: '123', …}
      if (!matchedAccount) {
        message.error("Email not Registered.");
        return false; 
      }
      if (matchedAccount.acc_password !== loginForm.password) {
        message.error("Incorrect Password");
        return false;
      }
      dispatch(setUserInfo(matchedAccount));
      if (!loginForm.remember) {
        // 不记住：页面刷新时清除本地存储（仅在当前会话有效）
        window.addEventListener("beforeunload", () => {
          removeUserInfoLS(); // 页面关闭/刷新前清除本地存储
        });
      }

      message.success("Login Success!");
      return true;
    } 
    catch (error) {
      console.error("登录过程出错：", error);
      message.error(`Login Failed:${error.message || "Network error"}`);
      return false;
    }
  }
}

// // Async action creator to fetch user profile information
// const fetchUserInfo = () => {
//   return async (dispatch) => {
//     const res = await getProfileAPI()
//     dispatch(setUserInfo(res.data))
//   }
// } 

export default userSliceReducer
export {clearUserInfo}
export {fetchLogin}
