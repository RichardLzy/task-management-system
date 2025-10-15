import { createSlice } from "@reduxjs/toolkit";
import { setTokenLS, getTokenLS, removeTokenLS } from "@/utils";
import { loginAPI, getProfileAPI } from "@/apis/user";

// Create a Redux slice for managing user-related state (token and user information)
const userSlice = createSlice({
  name:"user-slice",
  // Initial state: retrieve token from localStorage if it exists, empty user info initially
  initialState:{
    token: getTokenLS() || '',
    userInfo: {},
  },
  // Reducer functions to update the state
  reducers:{
    // Set the authentication token in both Redux state and localStorage
    setUserToken (state, action){
      state.token = action.payload
      setTokenLS(action.payload) //
    },
    // Set user information in Redux state
    setUserInfo (state, action){
      state.userInfo = action.payload
    },
    // Clear all user-related state and remove token from localStorage (logout)
    clearUserInfo (state){
      state.token=''
      state.userInfo={}
      removeTokenLS()
    },
  }
})
// Extract action creators from the slice
const {setUserToken, setUserInfo, clearUserInfo} = userSlice.actions
// Extract the reducer to be used in Redux store configuration
const userSliceReducer = userSlice.reducer

// Async action creator to handle user login
const fetchLogin = (loginForm) => {
  return async (dispatch) => {
    // Call login API with user credentials
    const res = await loginAPI(loginForm)
    // Dispatch setToken action to update state with the received token
    dispatch(setUserToken(res.data.token))
  }
}
// Async action creator to fetch user profile information
const fetchUserInfo = () => {
  return async (dispatch) => {
    // Call API to get user profile data
    const res = await getProfileAPI()
    // Dispatch setUserInfo action to update state with user details
    dispatch(setUserInfo(res.data))
  }
} 

export default userSliceReducer
export {clearUserInfo}
export {fetchLogin, fetchUserInfo}
