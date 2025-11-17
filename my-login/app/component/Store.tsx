import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./loginSlice";
import userReducer from "./signupSlice";

export const store = configureStore({
  reducer: {

    auth: authReducer,
    user:userReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
