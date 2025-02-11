import { createSlice, ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { DataStatus, taskState } from "../types/statesTypes";
import {
  fetchAddTask,
  fetchDeleteTask,
  fetchGetUserTasks,
  fetchUpdateTask,
} from "../fetchs/taskFetch";
import { TaskResponse } from "../types/ITask";

const initialTaskState: taskState = {
  error: null,
  status: DataStatus.IDLE,
  tasks: null,
};

const taskSlice = createSlice({
  name: "task",
  initialState: initialTaskState,
  reducers: {},
  extraReducers(builder: ActionReducerMapBuilder<taskState>) {
    builder
      .addCase(fetchAddTask.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.tasks?.push(action.payload as unknown as TaskResponse);
      })
      .addCase(fetchGetUserTasks.pending, (state) => {
        state.status = DataStatus.LOADING;
        state.error = null;
        state.tasks = null;
      })
      .addCase(fetchGetUserTasks.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.tasks = action.payload as unknown as TaskResponse[];
      })
      .addCase(fetchUpdateTask.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        const index =
          state.tasks?.findIndex(
            (task) => task._id === action.payload._id
          ) || -1;
        if (index !== -1 && state.tasks) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(fetchDeleteTask.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.tasks = (state.tasks ?? []).filter(
          (task) => task._id !== action.payload._id
        );
      });
  },
});

export default taskSlice;
