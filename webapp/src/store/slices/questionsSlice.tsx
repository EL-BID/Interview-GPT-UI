
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IQuestion, IQuestionnaire } from '../../models/IQuestion';
import { questions } from '../../mock/mockQuestions';





const initialState: IQuestionnaire = {
    questions: [],
    status: 'idle',
    error: null
};

//axios para traer las preguntas 
export const fetchQuestions = createAsyncThunk<IQuestion[]>('questions/fetchQuestions',
    async () => {
        return new Promise<IQuestion[]>((resolve) => {
            setTimeout(() => 
                resolve(questions), 1000)
        })
    })




const questionsSlice = createSlice({
    name: 'questionnaire',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchQuestions.fulfilled, (state, action) => {
            state.status = 'succeeded',
                state.questions = action.payload
        })
    }

})



export default questionsSlice.reducer