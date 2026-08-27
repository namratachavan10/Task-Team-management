import { createSlice } from "@reduxjs/toolkit";

const savedToken = localStorage.getItem("token");
const savedUser = localStorage.getItem("user");

const initialState = {
  token: savedToken || null,
  user: savedUser ? JSON.parse(savedUser) : null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    loginRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    loginSuccess: (state, action) => {
      const payload = action.payload || {};

      state.token = payload.token || null;
      state.user = payload.user || null;
      state.loading = false;
      state.error = null;

      if (payload.token) {
        localStorage.setItem("token", payload.token);
      }

      if (payload.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(payload.user)
        );
      }
    },

    loginFailure: (state, action) => {
      state.loading = false;
      state.error =
        action.payload || "Login failed.";
    },

    logout: (state) => {
      state.token = null;
      state.user = null;
      state.loading = false;
      state.error = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});

export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  logout,
} = authSlice.actions;

export default authSlice.reducer;