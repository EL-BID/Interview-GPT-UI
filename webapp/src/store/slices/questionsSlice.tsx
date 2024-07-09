
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IInterview, IQuestion } from '../../models/IQuestion';
import { getInterview } from '../../services/interview.service';
import { IInterviewState } from '../../models/IInterviewState';




const initialState: IInterviewState = {
    data: null,
    loading: false,
    error: null,
};


export const fetchQuestions = createAsyncThunk<IInterview>(
    'get/interview',
    async () => {
        try {
            const response = await getInterview('705022aa-0120-4a64-be20-3d2f67d83f92');
            return response;
        } catch (error) {
            console.error('Error fetching interview data:', error);
        }
    }
);



const interviewSlice = createSlice({
    name: 'interview',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchQuestions.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchQuestions.fulfilled, (state, action: PayloadAction<IInterview>) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchQuestions.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch interview';
            });
    }

})



export default interviewSlice.reducer