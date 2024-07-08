import React, { useEffect, useState } from "react";
import { IQuestion } from "../../models/IQuestion";
import { Box, Button, TextField } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { saveAnswer } from "../../store/slices/answerQuestionSlice";

import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import { Mic, MicOff } from "@mui/icons-material";

import SendIcon from '@mui/icons-material/Send';
import styles from "./Questionnaire.module.scss";

import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";


const questions: IQuestion[] = [
  { id: 1, text: "What did you learn the last year" },
  { id: 2, text: "What did you learn yesterday" },
];

function Questions() {
  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();

  const { questionId } = useParams<{ questionId: string }>();
  const currentQuestionIndex = parseInt(questionId || "") - 1;
  const currentQuestion = questions[currentQuestionIndex];

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const answers = useSelector((state: RootState) => state.interviewAnswer.answers);
  const [answer, setAnswer] = useState(answers[currentQuestion.id] || "");


  useEffect(() => {
    setAnswer(answers[currentQuestion.id] || "");
  }, [currentQuestion.id, answers]);

  useEffect(() => {
    setAnswer(transcript);
  }, [transcript]);

  const handleNextQuestion = () => {
    resetTranscript();
    dispatch(
      saveAnswer({
        questionId: currentQuestion.id,
        answer,
      })
    );

    if (currentQuestionIndex < questions.length - 1) {
      navigate(`/questions/${currentQuestionIndex + 2}`);
    } else {
      navigate("/Result");
    }
  };

  const goBack = () => {
    navigate(-1);
  };


  return (
    <div className={styles.container}>
      <div className={styles.container_center}>
        <div style={{ marginBottom: "40px" }}>
          <p>Question {questions[currentQuestionIndex].id}</p>
          <h2>
            {questions[currentQuestionIndex].text} <HeadphonesOutlinedIcon />{" "}
          </h2>
          <p>Write or use the microphone to answer</p>
          <Button
            variant="text"
            className={listening ? styles.button_stoprecording : styles.button_recording}
            onClick={() => {
              if (!listening) SpeechRecognition.startListening({ continuous: true, language: "en" });
              else SpeechRecognition.stopListening();
            }}
            startIcon={listening ? <MicOff className={styles.icon_button} /> : <Mic className={styles.icon_button} />}
          >
            {listening ? "Stop capturing" : "Capture"}
          </Button>
        </div>
        <TextField
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          variant="outlined"
          multiline
          minRows={5}
          maxRows={12}
          inputProps={{ cols: 40 }}
          fullWidth
        ></TextField>

        <Box
          sx={{
            paddingTop: '12px',
            display: 'flex',
            flexDirection: 'row'


          }}>
          <Button className={styles.buttonBack} variant="outlined" onClick={goBack}>
            Back
          </Button>
          {currentQuestionIndex < questions.length - 1 ?
            <Button variant="contained" onClick={handleNextQuestion}>
              Next
            </Button>
            : <Button
              variant="contained"
              onClick={handleNextQuestion}
              disabled={answer.length === 0} // Disable button if textValue is empty
             /*  endIcon={<SendIcon />} */>
              Generate
            </Button>}

        </Box>
      </div>
    </div>
  );
}

export default Questions;
