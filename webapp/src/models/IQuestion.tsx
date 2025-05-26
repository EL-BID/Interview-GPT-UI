export interface IQuestion {
  Id: number;
  InterviewId: number;
  QuestionText: string;
  QuestionOrder: number;
  IsRequired: boolean;
  Context?: string;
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
  Invitations?: Array<{
    Id?: number;
    InterviewId: number;
    Email: string;
    InvitationCode: string;
    InvitationStatus: string;
    CreatedAt: string;
  }>;
  edit?: null;
  delete: null;
  ChatMode: boolean,
  Tags: any,
  Sessions:any[],
  Status:any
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

export interface IChatResponse {
  status: string;
  thread_id: string;
  is_complete: boolean;
  current_question: {
    question: string;
    context: string;
  };
  question_number: number;
  total_questions: number;
  messages: Array<{
    role: string;
    content: string;
  }>;
}

export interface IChatRequest {
  thread_id: string;
  question: {
    question: string;
    context: string;
    question_number: number;
    total_questions: number;
  };
  user_data: {
    nombre: string;
  };
  user_response: string;
  description: string;
  language: string;
}

export interface ICheckpointMessage {
  role: string;
  content: string;
}

export interface ICheckpoint {
  id: string;
  timestamp: string;
  messages: ICheckpointMessage[];
  is_complete: any;
}

export interface ICheckpointResponse {
  status: string;
  thread_id: string;
  checkpoints: ICheckpoint[];
  last_checkpoint: ICheckpoint;
}

