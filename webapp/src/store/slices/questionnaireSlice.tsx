import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IAnswer } from '../../models/IAnswer';



const initialState: IAnswer = {
    answers: {},
};


const questionnaireSlice = createSlice({
    name: 'interview',
    initialState,
    reducers: {
        saveAnswer: (state, action: PayloadAction<{ questionId: number, answer: string }>) => {
            const { questionId, answer } = action.payload
            state.answers[questionId] = answer
        }
    }

})


export const { saveAnswer } = questionnaireSlice.actions

export default questionnaireSlice.reducer