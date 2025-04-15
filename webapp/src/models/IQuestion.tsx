export interface IQuestion {
  Id: number;
  InterviewId: number;
  QuestionText: string;
  QuestionOrder: number;
  IsRequired: boolean;
  Context: string
}

//meaning of idle: period of inactivity or a pause in participation
export interface IInterview {
  Id: number;
  Title: string;
  Description: string;
  CreatedAt: string;
  CreatedBy: string;
  Prompt: string;
  Model: string;
  Uuid: string;
  Questions: IQuestion[];
  Invites?: null;
  edit?: null;
  delete: null;
  ChatMode: boolean
}

export interface IResponse {
  Id: number;
  InterviewInvitationId: number;
  InterviewQuestionId: number;
  ResponseText: string;
  CreatedAt: string;
  UpdatedAt: string;
  InterviewId?:string, 
  SessionId?:number
}

export interface IResults {
  Id: number;
  InterviewInvitationId: number;
  ResultUser: string;
  ResultAi: string;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface IInvitations {
  Id?: number;
  InterviewId: number;
  Email: string;
  InvitationCode: string;
  InvitationStatus: string;
  CreatedAt: string;
  Results: IResults[];
  Responses: IResponse[];
}

export interface IInterviewApi2 {
  AuthOnly:boolean,
  CompletedMessage:string,
  CompletedTitle:string,
  CreatedAt:string,
  CreatedBy:string,
  Description:string,
  Id:number,
  InvitationOnly:boolean,
  Invitations: IInvitations[],
  Model:string,
  Prompt:string,
  Questions: IQuestion[],
  Status:string,
  Title:string,
  Uuid:string,
  WelcomeMessage:string,
  WelcomeTitle:string
}

