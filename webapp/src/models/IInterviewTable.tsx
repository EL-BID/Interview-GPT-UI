import { IInterview } from "./IQuestion";

type Status = "active" | "inactive";

export interface IInterviewItem {
  Id: number;
  Title: string;
  Description: string;
  CreatedAt: string;
  CreatedBy: string;
  Prompt: string;
  Model: string;
  Uuid: string;
  Status: Status;
  Questions?: string[];
  Invitations?: string[];
}
  
  export interface HeadTable {
    disablePadding: boolean;
    id: keyof IInterviewItem;
    label: string;
    numeric: boolean
  }
  