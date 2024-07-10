import React, { useEffect, useState } from "react";
import { IQuestion } from "../../models/IQuestion";
import { Box, Button, TextField } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { saveAnswer } from "../../store/slices/answerQuestionSlice";

import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import { Mic, MicOff } from "@mui/icons-material";

import SendIcon from '@mui/icons-material/Send';
import styles from "./Questionnaire.module.scss";

import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import { fetchQuestions } from "../../store/slices/questionsSlice";
import { IInterviewState } from "../../models/IInterviewState";


function Questions() {



  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const uuid = useSelector((state: RootState) => state.uuidData.uuid);

  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();
  const { data, loading, error } = useSelector((state: { interview: IInterviewState }) => state.interview);
  const { questionId } = useParams<{ questionId: string }>();

  const answers = useSelector((state: RootState) => state.interviewAnswer.answers);


  const currentQuestionIndex = parseInt(questionId || "") - 1;
  const currentQuestion: IQuestion | undefined = data?.Questions[currentQuestionIndex];

  const [answer, setAnswer] = useState<string>("");
/* 
  useEffect(() => {
    dispatch(fetchQuestions());
  }, [dispatch]); */

  useEffect(() => {
    if (currentQuestion && currentQuestion.Id !== undefined) {
      setAnswer(answers[currentQuestion.Id] || "");
    }
  }, [currentQuestion, answers]);




  useEffect(() => {
    setAnswer(transcript);
  }, [transcript]);

  const handleNextQuestion = () => {
    if (!currentQuestion) return;
    resetTranscript();
    dispatch(
      saveAnswer({
        questionId: currentQuestion.Id,
        answer,
      })
    );

    if (currentQuestionIndex < (data?.Questions.length || 0) - 1) {
      navigate(`/${uuid}/questions/${currentQuestionIndex + 2}`);
    } else {
      navigate(`/${uuid}/Result`);
    }
  };

  const goBack = () => {
    navigate(-1);
  };


  return (
    <div className={styles.container}>
      <div className={styles.container_center}>
        <div style={{ marginBottom: "40px" }}>
          <p>Question {currentQuestionIndex+ 1}{/* {data?.Questions[currentQuestionIndex].Id} */}</p>
          <h2>
            {data?.Questions[currentQuestionIndex].QuestionText} <HeadphonesOutlinedIcon />{" "}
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
          {currentQuestionIndex < (data?.Questions.length || 0) - 1 ?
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
