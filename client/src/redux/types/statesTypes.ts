import { IDocument } from "./IDocument";
import { ICustomer } from "./ICustomer";
import { IProduct } from "./IProduct";
import { IProvider } from "./IProvider";
import { IShortage } from "./IShortage";
import { ITask } from "./ITask";
import { IUser } from "./IUser";

export enum DataStatus {
  LOADING = "LOADING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED",
  IDLE = "IDLE",
}

export interface userState {
  error: string | null;
  status: DataStatus;
  user: null | IUser;
}

export interface taskState {
  error: string | null;
  status: DataStatus;
  tasks: null | ITask[];
}

export interface productState {
  error: string | null;
  status: DataStatus;
  products: null | IProduct[];
}

export interface shortageState {
  error: string | null;
  status: DataStatus;
  shortages: null | IShortage[];
}

export interface documentState {
  error: string | null;
  status: DataStatus;
  documents: null | IDocument[];
}

export interface customerState {
  error: string | null;
  status: DataStatus;
  customers: null | ICustomer[];
}

export interface providerState {
  error: string | null;
  status: DataStatus;
  providers: null | IProvider[];
}
