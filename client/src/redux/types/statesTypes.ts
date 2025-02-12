import { DocumentResponse } from "./IDocument";
import { CustomerResponse } from "./ICustomer";
import { ProductResponse } from "./IProduct";
import { ProviderResponse } from "./IProvider";
import { ShortageResponse } from "./IShortage";
import { UserResponse } from "./IUser";
import { TaskResponse } from "./ITask";

export enum DataStatus {
  LOADING = "LOADING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED",
  IDLE = "IDLE",
}

export interface userState {
  error: string | null;
  status: DataStatus;
  user: null | UserResponse;
}

export interface taskState {
  error: string | null;
  status: DataStatus;
  tasks: null | TaskResponse[];
}

export interface productState {
  error: string | null;
  status: DataStatus;
  products: null | ProductResponse[];
}

export interface shortageState {
  error: string | null;
  status: DataStatus;
  shortages: null | ShortageResponse[];
}

export interface documentState {
  error: string | null;
  status: DataStatus;
  documents: null | DocumentResponse[];
}

export interface customerState {
  error: string | null;
  status: DataStatus;
  customers: null | CustomerResponse[];
}

export interface providerState {
  error: string | null;
  status: DataStatus;
  providers: null | ProviderResponse[];
}
