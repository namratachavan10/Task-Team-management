import { useCallback } from "react";
import { useDispatch } from "react-redux";
import api from "../services/api";

import {
  tasksRequest,
  tasksSuccess,
  tasksFailure,
} from "../store/tasksSlice";

export function useTasks() {
  const dispatch = useDispatch();

  const fetchTasks = useCallback(
    async (filters = {}) => {
      dispatch(tasksRequest());

      try {
        const params = {};

        if (filters.search) {
          params.search = filters.search;
        }

        if (filters.status && filters.status !== "All") {
          params.status = filters.status;
        }

        if (filters.priority && filters.priority !== "All") {
          params.priority = filters.priority;
        }

        if (filters.sort) {
          params.sort = filters.sort;
        }

        if (filters.page) {
          params.page = filters.page;
        }

        const { data } = await api.get("/tasks", { params });

        dispatch(tasksSuccess(data));

        return data;
      } catch (error) {
        const message =
          error.response?.data?.message ||
          "Failed to load tasks.";

        dispatch(tasksFailure(message));

        throw error;
      }
    },
    [dispatch]
  );

  return {
    fetchTasks,
  };
}