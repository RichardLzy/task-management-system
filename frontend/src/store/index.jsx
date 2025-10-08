import { configureStore } from "@reduxjs/toolkit";
import userSliceReducer from "./modules/user";

// Configure and create the Redux store
// The store holds the entire application state and provides methods to interact with it
const appReduxStore = configureStore({
  // Define the root reducers for the store
  // Each key in the reducer object represents a slice of the application state
  reducer:{
    // Assign the userReducer to manage the "user" slice of the state
    // This means all state related to user (token, userInfo) will be under store.getState().user
    "user-slice":userSliceReducer
  }
})

export default appReduxStore
