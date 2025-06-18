interface SimplifiedInterviewData {
  interviewContext: {
    title: string;
    description: string;
    prompt: string;
    createdBy: string;
    invitations: any[];
  };
  sessions: Array<{
    sessionUser: string;
    userRating: number | null;
    customInstructions: string;
    createdAt: string;
    responses: Array<{
      question: string;
      conversation: any; 
    }>;
  }>;
}

export const transformInterviewData = (interviewData: any): SimplifiedInterviewData => {

  const interviewContext = {
    title: interviewData.Title,
    description: interviewData.Description,
    prompt: interviewData.Prompt,
    createdBy: interviewData.CreatedBy,
    invitations: interviewData.Invitations,
  };
  console.log("interviewData", interviewData);

  const sessions = interviewData.Sessions
    .filter((session: any) => session.Status === "Completed")
    .map((session: any) => {
      const responses = interviewData.Questions.map((question: any) => {
        const responseObj = session.Responses.find(
          (response: any) => response.InterviewQuestionId === question.Id
        );
        if (!responseObj) return null;
        let conversation: any = responseObj.ResponseText;
        try {
          const parsed = JSON.parse(responseObj.ResponseText);
          if (Array.isArray(parsed)) {
            conversation = parsed;
          }
        } catch {
          
        }
        return {
          question: question.QuestionText,
          conversation,
        };
      }).filter(Boolean);

      return {
        sessionUser: session.SessionUser,
        createdAt: session.CreatedAt,
        responses,
      };
    });

  console.log("sessions", sessions);
  console.log("interviewContext", interviewContext);

  return {
    interviewContext,
    sessions,
  };
}; 