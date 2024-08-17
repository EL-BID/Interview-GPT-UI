import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IAnswer } from '../../models/IAnswer';


//load state to localstorage to make it persistant
const loadState = () =>{
    try{
        const dataStore = localStorage.getItem('questionAnswer')
        if(dataStore === null){
            return undefined
        } 
        return JSON.parse(dataStore)
    }
    catch(err){
        return undefined
    }
}

//load state to localstorage to make it persistant
const saveState = (answer:IAnswer)=>{
    try{
        const dataStore = JSON.stringify(answer)
        localStorage.setItem('questionAnswer', dataStore)
    }
    catch(err){
        return undefined
    }
}


const initialState: IAnswer = loadState() || {
    answers: {},
};


const answerQuestionSlice = createSlice({
    name: 'interview',
    initialState,
    reducers: {
        saveAnswer: (state, action: PayloadAction<{ questionId: number, answer: string }>) => {
            const { questionId, answer } = action.payload
            state.answers[questionId] = answer

            saveState(state)
        }
    }

})


export const { saveAnswer } = answerQuestionSlice.actions

export default answerQuestionSlice.reducer