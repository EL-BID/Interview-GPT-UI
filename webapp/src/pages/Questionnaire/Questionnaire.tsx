import React, { useEffect, useState } from 'react'
import { IQuestion } from '../../models/IQuestion'
import { Button, TextField } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { saveAnswer } from '../../store/slices/answerQuestionSlice';


const questions: IQuestion[] = [{ id: 1, text: 'What did you learn the last year' }, { id: 2, text: 'What did you learn yesterday' }]


function Questions() {


  const { questionId } = useParams<{ questionId: string }>();
  const currentQuestionIndex = parseInt(questionId || '' ) - 1;
  const currentQuestion = questions[currentQuestionIndex];





  const navigate = useNavigate();
  const dispatch = useDispatch()

  const answers = useSelector((state: RootState) => state.interviewAnswer.answers)
  const [answer, setAnswer] = useState(answers[currentQuestion.id] || '')



  useEffect(() => {
    setAnswer(answers[currentQuestion.id] || '')
  }, [currentQuestion.id, answers])



  const handleNextQuestion = () => {

    dispatch(saveAnswer({
      questionId: currentQuestion.id, answer
    }))

    if (currentQuestionIndex < questions.length - 1) {
      navigate(`/questions/${currentQuestionIndex + 2}`)
    }

    else {
      navigate('/Result')
    }

  }


  return (
    <div>
      <h2>{questions[currentQuestionIndex].text}</h2>
      <TextField
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        variant='outlined'
        fullWidth
      ></TextField>
      <Button variant='contained' color='primary' onClick={handleNextQuestion}>
        {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Finish'}
      </Button>
    </div>
  )
}

export default Questions