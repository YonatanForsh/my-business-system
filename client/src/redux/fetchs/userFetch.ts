import { createAsyncThunk } from "@reduxjs/toolkit";
import { UserResponse, UserRequest } from "../types/IUser";
import { LoginRequest } from "../types/ILogin";

const BASE_URL = import.meta.env.VITE_BASE_URL + 'user';

export const fetchRegister = createAsyncThunk<UserResponse, UserRequest>("user/register",
    async (newUser: UserRequest, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/register`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newUser)
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('ההרשמה נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`ההרשמה נכשלה : ${error}`);
        }
    }
);

export const fetchLogin = createAsyncThunk<UserResponse, LoginRequest>("user/login", 
    async (login: LoginRequest, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/login`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(login)
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('הכניסה נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`הכניסה נכשלה : ${error}`);
        }
    }
);

export const fetchUpdateUser = createAsyncThunk<UserResponse, { userId: string; user: UserRequest }>("user/update",
    async (userDetails: {userId: string, user: UserRequest}, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${userDetails.userId}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(userDetails.user)
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('העדכון נכשל');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`העדכון נכשל : ${error}`);
        }
    } 
);

export const fetchDeleteUser = createAsyncThunk<UserResponse, string>("user/delete",
    async (userId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `http://localhost:3000/api/user/${userId}`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" }
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('מחיקת משתמש נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`מחיקת משתמש נכשלה : ${error}`);
        }
    } 
);
