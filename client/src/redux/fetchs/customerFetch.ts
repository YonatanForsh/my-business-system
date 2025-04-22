import { createAsyncThunk } from "@reduxjs/toolkit";
import { CustomerRequest, CustomerResponse } from "../types/ICustomer";

const BASE_URL = import.meta.env.VITE_BASE_URL + "person";

export const fetchAddCustomer = createAsyncThunk<CustomerResponse, CustomerRequest>(
  "customer/create",
  async (customer: CustomerRequest, thunkApi) => {
    try {
      const answer = await fetch(`${BASE_URL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...customer, role: "customer" }),
      });
      if (answer.status != 201) {
        thunkApi.rejectWithValue("הוספת לקוח נכשלה");
      }
      return await answer.json();
    } catch (error) {
      thunkApi.rejectWithValue(`הוספת לקוח נכשלה : ${error}`);
    }
  }
);

export const fetchGetUserCustomers = createAsyncThunk<CustomerResponse[], string>(
  "customer/get",
  async (userId: string , thunkApi) => {
    try {
      const answer = await fetch(
        `${BASE_URL}/${userId}/customer`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );
      if (answer.status != 200) {
        thunkApi.rejectWithValue("טעינת לקוחות נכשלה");
      }
      return await answer.json();
    } catch (error) {
      thunkApi.rejectWithValue(`טעינת לקוחות נכשלה : ${error}`);
    }
  }
);

export const fetchUpdateCustomer = createAsyncThunk<CustomerResponse, { personId: string; person: CustomerRequest }>(
  "customer/update",
  async (personDetails: { personId: string; person: CustomerRequest }, thunkApi) => {
    try {
      const answer = await fetch(`${BASE_URL}/${personDetails.personId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(personDetails.person),
      });
      if (answer.status != 200) {
        thunkApi.rejectWithValue("עדכון לקוח נכשל");
      }
      return await answer.json();
    } catch (error) {
      thunkApi.rejectWithValue(`עדכון לקוח נכשל : ${error}`);
    }
  }
);

export const fetchDeleteCustomer = createAsyncThunk<CustomerResponse, string>(
  "customer/delete",
  async (personId: string, thunkApi) => {
    try {
      const answer = await fetch(`${BASE_URL}/${personId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (answer.status != 200) {
        return thunkApi.rejectWithValue("מחיקת לקוח נכשלה");
      }
      return await answer.json();
    } catch (error) {
      thunkApi.rejectWithValue(`מחיקת לקוח נכשלה : ${error}`);
    }
  }
);
