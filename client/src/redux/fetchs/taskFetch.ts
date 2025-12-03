import { createAsyncThunk } from "@reduxjs/toolkit";
import { TaskRequest, TaskResponse } from "../types/ITask";

const BASE_URL = import.meta.env.VITE_BASE_URL + 'task';

export const fetchAddTask = createAsyncThunk<TaskResponse, TaskRequest>("task/create",
    async (task: TaskRequest, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(task)
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('הוספת משימה נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`הוספת משימה נכשלה : ${error}`);
        }
    }
);

export const fetchGetUserTasks = createAsyncThunk<TaskResponse[], string>("task/get",
    async (taskId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${taskId}`,
                {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('טעינת המשימות נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`טעינת המשימות נכשלה : ${error}`);
        }
    } 
);

export const fetchUpdateTask = createAsyncThunk<TaskResponse, { taskId: string, task: TaskRequest }>("task/update",
    async (taskDetails: {taskId: string, task: TaskRequest}, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${taskDetails.taskId}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(taskDetails.task)
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('עדכון המשימה נכשל');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`עדכון המשימה נכשל : ${error}`);
        }
    } 
);

export const fetchDeleteTask = createAsyncThunk<TaskResponse, string>("task/delete",
    async (taskId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${taskId}`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('מחיקת המשימה נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`מחיקת המשימה נכשלה : ${error}`);
        }
    } 
);
