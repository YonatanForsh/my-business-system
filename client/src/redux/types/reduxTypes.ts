import { IDocument } from "./IDocument";
import { IPerson } from "./IPerson";
import { IProduct } from "./IProduct";
import { IShortage } from "./IShortage";
import { ITask } from "./ITask";
import { IUser } from "./IUser";

export enum DataStatus {
  LOADING = "LOADING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED",
  IDLE = "IDLE"
};

export interface userState {
  error: string | null;
  status: DataStatus;
  user: null | IUser;
};

export interface taskState {
    error: string | null;
    status: DataStatus;
    tasks: null | ITask [];
};

export interface productState {
    error: string | null;
    status: DataStatus;
    products: null | IProduct [];
};

export interface shortageState {
    error: string | null;
    status: DataStatus;
    shortages: null | IShortage [];
};

export interface documentState {
    error: string | null;
    status: DataStatus;
    documents: null | IDocument [];
};

export interface customerState {
    error: string | null;
    status: DataStatus;
    customers: null | IPerson [];
};

export interface providerState {
    error: string | null;
    status: DataStatus;
    providers: null | IPerson [];
};
