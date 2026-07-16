import { createSlice } from "@reduxjs/toolkit";

const clientSlice = createSlice({
  name: "client",
  initialState: {
    client: {} || null,
  },
  reducers: {
    clientDispatch: (state, action) => {
      state.client = action.payload;
    },
  },
});

export const { clientDispatch } = clientSlice.actions;

export default clientSlice.reducer;
