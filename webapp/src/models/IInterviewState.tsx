import { IInterview } from "./IQuestion";

export interface IInterviewState {
    data: IInterview | null;
    loading: boolean;
    error: string | null;
}
