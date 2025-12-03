declare module "@ag-media/react-pdf-table" {
    import { ReactNode } from "react";
    import { Style } from "@react-pdf/types";
  
    export const Table: (props: { children: ReactNode; style?: Style }) => JSX.Element;
    export const TH: (props: { children: ReactNode; style?: Style }) => JSX.Element;
    export const TR: (props: { children: ReactNode; style?: Style }) => JSX.Element;
    export const TD: (props: { children: ReactNode; style?: Style }) => JSX.Element;
  }
  