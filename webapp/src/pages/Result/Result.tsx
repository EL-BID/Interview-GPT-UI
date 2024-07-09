import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import styles from "./Result.module.scss";
import { Box, Button, TextField } from '@mui/material';
import { IInterviewState } from "../../models/IInterviewState";
import { AppDispatch, RootState } from "../../store/store";
import { useSelector } from "react-redux";
import { generateInterviewGPT } from "../../services/interview.service";

function Result() {
  const navigate = useNavigate();

  const [answerModel, setAnswerModel] = useState(
    "Response using model GPT - 4, the summary of your answers are the following"
  );
  const [answerByUser, setAnswerByUser] = useState("");
  const [responseInterview, setResponseInterview] = useState<string>("");

  const answers = useSelector(
    (state: RootState) => state.interviewAnswer.answers
  );
  // answers = {1: "resp1", 2: "resp2"}

  const { data } = useSelector(
    (state: { interview: IInterviewState }) => state.interview
  );

  // pregunta y respuesta
  //prguntas sobre segumiento de operaciones del sector social, ambiental
  //[q:question1 /n a:answer1, q:question2 /n a:answer2]
  // te dejo las respuestas en un array

  const sendInterview = () => {
    //post
  };

  useEffect(() => {
    const userInterviewData = data!.Questions.map(
      (quest, index) =>
        `\n${index + 1}-quest:${quest.QuestionText}\n ans:${answers[quest.Id]}`
    );

    const prompt = `${data!.Prompt}\n ${userInterviewData}`;
    console.log("prompt", prompt);

    const openFunc = async () => {
      await generateInterviewGPT(prompt, setResponseInterview);
    };

    openFunc();
  }, [data, answers]);

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className={styles.container}>
      <div className={styles.container_center}>
        <h1>You are done!</h1>
        <p>Everything is set for download</p>
        <TextField
          value={responseInterview}
          onChange={(e) => setAnswerByUser(e.target.value)}
          variant="outlined"
          multiline
          minRows={5}
          maxRows={20}
          inputProps={{ cols: 40 }}
          fullWidth
        ></TextField>
        <Box
          sx={{
            paddingTop: "12px",
            display: "flex",
            flexDirection: "row",
          }}
        >
          <Button
            className={styles.buttonBack}
            variant="outlined"
            onClick={goBack}
          >
            Back
          </Button>
          <Button variant="contained" onClick={sendInterview}>
            Submit
          </Button>
        </Box>
      </div>
    </div>
  );
}

export default Result