export interface IQuestion {
  id: number;
  text: string;
}


//meaning of idle: period of inactivity or a pause in participation
export interface IQuestionnaire {
  questions: IQuestion[];
  status: 'idle' | 'pending' | 'succeeded'| 'failed';
  error: string | null
}
