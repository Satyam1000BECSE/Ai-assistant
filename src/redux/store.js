// redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import chatReducer from "./chatSlice";
import statsReducer from "./statsSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
    stats: statsReducer
  }
});
