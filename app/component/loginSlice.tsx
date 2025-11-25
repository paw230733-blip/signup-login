import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  token: string | null;
  user: any | null;
  otp: string | null;
  email: string | null;
}

const initialState: AuthState = {
  token: null,
  user: null,
  otp: null,
  email: null,
};

const loginSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    setUser: (state, action: PayloadAction<any>) => {
      state.user = action.payload;
    },
    setOtp: (state, action: PayloadAction<string>) => {
      state.otp = action.payload;
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    logout: (state) => {
      state.token = null;
      state.user = null; 
    },
  },
});

export const { setToken, setUser, setOtp, setEmail, logout } = loginSlice.actions;
export default loginSlice.reducer;
