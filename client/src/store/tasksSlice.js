import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  page: 1,
  pages: 1,
  total: 0,
  loading: false,
  error: null,
};

const tasksSlice = createSlice({
  name: "tasks",

  initialState,

  reducers: {
    tasksRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    tasksSuccess: (state, action) => {
      const payload = action.payload || {};

      state.items = Array.isArray(payload.items)
        ? payload.items
        : Array.isArray(payload.tasks)
        ? payload.tasks
        : Array.isArray(payload.data)
        ? payload.data
        : [];

      state.page = Number(payload.page) || 1;
      state.pages = Number(payload.pages) || 1;
      state.total = Number(payload.total) || state.items.length;

      state.loading = false;
      state.error = null;
    },

    tasksFailure: (state, action) => {
      state.loading = false;
      state.error =
        action.payload || "Failed to load tasks.";
    },

    clearTasks: (state) => {
      state.items = [];
      state.page = 1;
      state.pages = 1;
      state.total = 0;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  tasksRequest,
  tasksSuccess,
  tasksFailure,
  clearTasks,
} = tasksSlice.actions;

export default tasksSlice.reducer;