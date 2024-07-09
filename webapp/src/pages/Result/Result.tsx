import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import styles from "./Result.module.scss";
import { Box, Button, TextField } from '@mui/material';
import loadingVideo from '../../assets/loading.mp4'



function Result() {

  const navigate = useNavigate();


  const [answerModel, setAnswerModel] = useState('Response using model GPT - 4, the summary of your answers are the following')
  const [answerByUser, setAnswerByUser] = useState('')
  const [responseLessonSave, setResponseLessonSave] = useState<string>('')
  const [loading, setLoading] = useState(false)
  // pregunta y respuesta
  //prguntas sobre segumiento de operaciones del sector social, ambiental
  //[q:question1 /n a:answer1, q:question2 /n a:answer2}]
  // te dejo las respuestas en un array


  const sendInterview = () => {
    //post
  };

  useEffect(() => {

    const openFunc = async () => {

      try {
        const response = await fetch(`https://af-tl-np-openai.azurewebsites.net/api/interview-gpt-openai?`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ temperature: 0.2, prompt: "define las teorias de la fisica cuantica" }),
        })
        setLoading(false)
        if (response.body !== null) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let done = false;
          setLoading(true)

          while (!done) {
            setLoading(true)
            const { value, done: doneReading } = await reader.read();
            done = doneReading;
            const chunk = decoder.decode(value, { stream: true });
            setResponseLessonSave(prevData => prevData + chunk);

          }

        }


      }
      catch (e) {
        console.error('Error while streaming:', e);
      }

    }

    openFunc()

  }, [])


  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className={styles.container}>
      <div className={styles.container_center}>
        <h1>You are done!</h1>
        <p>Everything is set for  download</p>

          <TextField
            value={responseLessonSave}
            onChange={(e) => setAnswerByUser(e.target.value)}
            variant='outlined'
            multiline
            minRows={5}
            maxRows={20}
            inputProps={{ cols: 40 }}
            fullWidth
          ></TextField>
          

        <Box
          sx={{
            paddingTop: '12px',
            display: 'flex',
            flexDirection: 'row'


          }}
        >
          <Button className={styles.buttonBack} variant="outlined" onClick={goBack}>Back</Button>
          <Button variant="contained" onClick={sendInterview}>Submit</Button>
        </Box>
      </div>
    </div>
  )
}

export default Result