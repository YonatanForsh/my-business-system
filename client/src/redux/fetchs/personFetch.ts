import { createAsyncThunk } from "@reduxjs/toolkit";
import { IPerson } from "../types/IPerson";

const BASE_URL = import.meta.env.VITE_BASE_URL + 'person';

export const fetchAddPerson = createAsyncThunk("person",
    async (person: IPerson, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(person)
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('הוספת איש קשר נכשלה');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`הוספת איש קשר נכשלה : ${error}`);
        }
    } 
);

export const fetchGetUserPeopleByRole = createAsyncThunk("person",
    async (peopleDetails: { userId: string, role: string }, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${peopleDetails.userId}/${peopleDetails.role}`,
                {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('טעינת אנשי הקשר נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`טעינת אנשי הקשר נכשלה : ${error}`);
        }
    }
);

export const fetchUpdateShortage = createAsyncThunk("person",
    async (personDetails: {personId: string, person: IPerson}, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${personDetails.personId}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(personDetails.person)
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('עדכון איש קשר נכשל');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`עדכון איש קשר נכשל : ${error}`);
        }
    }
);

export const fetchDeletePerson = createAsyncThunk("person",
    async (personId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${personId}`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('מחיקת איש קשר נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`מחיקת איש קשר נכשלה : ${error}`);
        }
    }
);
