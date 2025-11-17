import { configureStore } from "@reduxjs/toolkit";
import loginReducer from "./loginSlice";
import authReducer from "../store/signupSlice";
export const store = configureStore({
  reducer: {
    auth: loginReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
