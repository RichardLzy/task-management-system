import { createSlice } from "@reduxjs/toolkit";
import { request } from "@/utils";
import { setTokenLS, getTokenLS } from "@/utils";

//
const userSlice = createSlice({
  name:"user-slice",
  initialState:{
    token: getTokenLS() || ''
  },
  reducers:{
    setToken (state, action){
      state.token = action.payload
      setTokenLS(action.payload) //
    }
  }
})

//
const {setToken} = userSlice.actions
//
const userReducer = userSlice.reducer

//
const mockRes = {
  data: {
    token: 'fake_token', 
    refresh_token: 'fake_refresh_token', 
    userInfo: { 
      id: '10086',
      name: 'Test User',
      avatar: 'https://picsum.photos/200'
    },
    code: 200, 
    message: 'log in sucess' 
  }
};
const fetchLogin = (loginForm) => {
  return async (dispatch) => {
    //
    // const res = await request.post('/authorizations', loginForm) // from backend
    //
    // dispatch(setToken(res.data.token))
    dispatch(setToken(mockRes.data.token)) //  delete
  }
}


export {fetchLogin ,setToken}
export default userReducer
