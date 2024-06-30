import {configureStore} from '@reduxjs/toolkit'
import questionnaireReducer from './slices/questionsSlice' //exported by default
import answerQuestionReducer from './slices/answerQuestionSlice' //exported by default


const store = configureStore({
    reducer: {
        questionnaire : questionnaireReducer, //questions
        interviewAnswer : answerQuestionReducer  //answers
    }
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store