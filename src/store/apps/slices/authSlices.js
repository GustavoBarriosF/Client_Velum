import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: {} || null,
  },
  reducers: {
    loginDispatch: (state, action) => {
      state.user = action.payload;
    },
    logout: (state, action) => {},
  },
});

export const { loginDispatch, logout } = authSlice.actions;

export default authSlice.reducer;
