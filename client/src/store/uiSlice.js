import { createSlice } from "@reduxjs/toolkit";

const initialDark = localStorage.getItem("task_dark") === "true";

const uiSlice = createSlice({
  name: "ui",
  initialState: { dark: initialDark },
  reducers: {
    toggleDark: (state) => {
      state.dark = !state.dark;
      localStorage.setItem("task_dark", String(state.dark));
    }
  }
});

export const { toggleDark } = uiSlice.actions;
export default uiSlice.reducer;
