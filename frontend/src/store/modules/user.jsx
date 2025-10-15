import { createSlice } from "@reduxjs/toolkit";
import { setTokenLS, getTokenLS, removeTokenLS } from "@/utils";
import { loginAPI, getProfileAPI } from "@/apis/user";

const USER_INFO_KEY = "user_info";

function getUserInfoLS() {
  const userInfoStr = localStorage.getItem(USER_INFO_KEY);
  if (!userInfoStr) return {};

  const userInfo = JSON.parse(userInfoStr);
  return Array.isArray(userInfo) ? userInfo[0] || {} : userInfo;
}

function setUserInfoLS(userInfo) {
  const validUserInfo = Array.isArray(userInfo) ? userInfo[0] || {} : userInfo;
  localStorage.setItem(USER_INFO_KEY, JSON.stringify(validUserInfo));
}

function removeUserInfoLS() {
  localStorage.removeItem(USER_INFO_KEY);
}

const userSlice = createSlice({
  name: "user-slice",
  initialState: {
    token: getTokenLS() || "",
    userInfo: getUserInfoLS() || {},
  },
  reducers: {
    setUserToken(state, action) {
      state.token = action.payload;
      setTokenLS(action.payload);
    },
    setUserInfo(state, action) {
      const validUserInfo = Array.isArray(action.payload) 
        ? action.payload[0] || {} 
        : action.payload;
      state.userInfo = validUserInfo;
      setUserInfoLS(validUserInfo);
    },
    clearUserInfo(state) {
      state.token = "";
      state.userInfo = {};
      removeTokenLS();
      removeUserInfoLS();
    },
  },
});

const { setUserToken, setUserInfo, clearUserInfo } = userSlice.actions;
const userSliceReducer = userSlice.reducer;

const fetchLogin = (loginForm) => {
  return async (dispatch) => {
    const mockRes = {
      data: {
        token: "test_fixed_token_123456",
        user: { id: 1, name: "Test User", email: "123@123.123" },
      },
    };
    dispatch(setUserToken(mockRes.data.token));
    dispatch(setUserInfo(mockRes.data.user));
  };
};

const fetchUserInfo = () => {
  return async (dispatch) => {
    try {
      const res = await getProfileAPI();
      const currentUser = Array.isArray(res.data) 
        ? res.data.find(user => user.acc_id === 2) || {} 
        : res.data;
      
      dispatch(setUserInfo(currentUser));
    } catch (error) {
      console.error("获取用户信息失败：", error);
      dispatch(clearUserInfo());
    }
  };
};

export default userSliceReducer;
export { setUserToken, setUserInfo, clearUserInfo };
export { fetchLogin, fetchUserInfo };