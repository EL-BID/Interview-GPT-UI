export interface IAnswer {
    answers: Record<number, string>;
  }


  export interface IAnswerData {
      InvitationCode: string,
      SessionId: number,
      ResponseText: string,
      InterviewQuestionId: number,
  }