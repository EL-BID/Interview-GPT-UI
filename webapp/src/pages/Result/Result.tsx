import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import styles from "./Result.module.scss";
import { Box, Button, TextField } from '@mui/material';

function Result() {

  const navigate = useNavigate();


  const [answerModel, setAnswerModel] = useState('Response using model GPT - 4, the summary of your answers are the following')
  const [answerByUser, setAnswerByUser] = useState('')


  const sendInterview = () => {
    //post
  };


  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className={styles.container}>
      <div className={styles.container_center}>
        <h1>You are done!</h1>
        <p>Everything is set for  download</p>
        <TextField
          value={answerModel}
          onChange={(e) => setAnswerByUser(e.target.value)}
          variant='outlined'
          multiline
          rows={6}
          inputProps={{ cols: 40 }}
          fullWidth
        ></TextField>
        <Box
          sx={{

            bottom: 0,
            left: 0,
            right: 0,
            width: '30%',
            display: 'flex',
            flexDirection: 'column',
            p: 2
          }}
        >
          <Button variant="contained" onClick={sendInterview}>Submit</Button>
          <Button className={styles.buttonBack} variant="outlined" onClick={goBack}>Back</Button>
        </Box>
      </div>
    </div>
  )
}

export default Result