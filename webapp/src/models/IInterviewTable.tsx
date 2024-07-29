import { IInterview } from "./IQuestion";

  export interface IInterviewItem{
    Id: number, 
    Title: string,
    CreatedAt: string,
    CreatedBy: string,
    Quantity: number,
    progress?:number
  }
  
  export interface HeadTable {
    disablePadding: boolean;
    id: keyof IInterviewItem;
    label: string;
    numeric: boolean
  }
  