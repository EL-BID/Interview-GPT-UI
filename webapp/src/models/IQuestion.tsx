export interface IQuestion {
  Id: number,
  InterviewId: number,
  QuestionText: string,
  QuestionOrder: number,
  IsRequired: boolean
}


//meaning of idle: period of inactivity or a pause in participation
export interface IInterview {
  Id: number,
  Title: string,
  Description: string,
  CreatedAt: string,
  CreatedBy: string,
  Prompt: string,
  Model: string,
  Uuid: string,
  Questions: IQuestion[],
  Invites?: null
  edit?:null
  delete:null
}


