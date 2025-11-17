
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
interface AuthState {
  email: string | null;
  token: string | null;
}

const initialState: AuthState = {
  email: null,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // when login is successful
    setCredentials: (state, action: PayloadAction<{ email: string; token: string }>) => {
      state.email = action.payload.email;
      state.token = action.payload.token;

      // 🧠 Save token to localStorage so it persists after refresh
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("email", action.payload.email);
    },

    // when logout
    logout: (state) => {
      state.email = null;
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("email");
    },

    // when page refresh, restore token from localStorage
    loadFromStorage: (state) => {
      const token = localStorage.getItem("token");
      const email = localStorage.getItem("email");
      if (token && email) {
        state.token = token;
        state.email = email;
      }
    },
  },
});

export const { setCredentials, logout, loadFromStorage } = authSlice.actions;
export default authSlice.reducer;