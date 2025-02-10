import { createSlice, ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { DataStatus, taskState } from "../types/reduxTypes";
import { fetchAddTask, fetchDeleteTask, fetchGetUserTasks, fetchUpdateTask } from "../fetchs/taskFetch";
import { ITask } from "../types/ITask";

const initialTasksState: taskState = {
  error: null,
  status: DataStatus.IDLE,
  tasks: null,
};

const taskSlice = createSlice({
    name: "tasks",
    initialState: initialTasksState,
    reducers: {
    },
    extraReducers(builder: ActionReducerMapBuilder<taskState>) {
        builder
        .addCase(fetchAddTask.fulfilled, (state, action) => {
            state.status = DataStatus.LOADING;
            state.error = null;
            state.tasks?.push(action.payload as unknown as ITask);
        })
        .addCase(fetchGetUserTasks.fulfilled, (state, action) => {
            state.status = DataStatus.LOADING;
            state.error = null;
            state.tasks = action.payload as unknown as ITask[];
        })
        .addCase(fetchUpdateTask.fulfilled, (state, action) => {
            state.status = DataStatus.LOADING;
            state.error = null;
            const index = state.tasks?.findIndex(task => task.description === action.payload.description) || -1;
            if (index !== -1 && state.tasks) {
                state.tasks[index] = action.payload
            }
        })
        .addCase(fetchDeleteTask.fulfilled, (state, action) => {
            state.status = DataStatus.LOADING;
            state.error = null;
            state.tasks = (state.tasks ?? []).filter(task => task.description !== action.payload.description);
        })
    },
});

export default taskSlice;
