import { IInterview, IQuestion, IInvitations } from "./IQuestion";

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
  Questions?: IQuestion[];
  Invitations?: IInvitations[];
}

export interface HeadTable {
  disablePadding: boolean;
  id: string;
  label: string;
  numeric: boolean;
}
