import React, { useState } from "react";
import styles from "./CreateInterview.module.scss";
import {
  Box,
  Fab,
  IconButton,
  Paper,
  TextField,
  Typography,
  Button,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { IQuestion } from "../../models/IQuestion";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { callAPI } from "../../services/interview.service";
import { useAuthToken } from "../../hooks/useAuthToken";

function CreateInterview() {
  const [showQuestionField, setShowQuestionField] = useState(false);
  const [newQuestion, setNewQuestion] = useState<string>("");

  const [questions, setQuestions] = useState<IQuestion[]>([]);
  const [interviewName, setInterviewName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [prompt, setPrompt] = useState<string>("");
  const accessToken = useAuthToken();

  const handleAddQuestion = () => {
    setShowQuestionField(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newQuestion.trim()) {
      const newQuestionObject: IQuestion = {
        Id: questions.length + 1,
        InterviewId: 1,
        QuestionText: newQuestion.trim(),
        QuestionOrder: questions.length + 1,
        IsRequired: true,
      };
      setQuestions([...questions, newQuestionObject]);
      setNewQuestion("");
      setShowQuestionField(false);
    }
  };

  const handleSaveInterview = async () => {
    const interviewData = {
      Title: interviewName,
      Description: description,
      Prompt: prompt,
      Model: "gpt-4o",
      Status: "active",
    };
    try {
      const options = {
        accessToken,
        endpoint: `https://fa-np-tl-interviewai.azurewebsites.net/api/interview`,
        method: "PUT",
        body: interviewData,
      };
      console.log("accessToken", accessToken);
      if (accessToken) {
        const response = await callAPI(options);
        console.log("response", response);
        return response;
      }
    } catch (error) {
      console.error("Error saving interview:", error);
    }
  };

  const handleEditQuestion = (questionId: number) => {};

  const handleDeleteQuestion = (questionId: number) => {
    setQuestions(questions.filter((question) => question.Id !== questionId));
  };

  const handleMoveQuestion = (questionId: number, action: string) => {
    setQuestions((prevQuestions) => {
      // Clonamos las preguntas para evitar mutaciones directas
      const updatedQuestions = [...prevQuestions];

      // Encontrar el índice y la pregunta correspondiente
      const index = updatedQuestions.findIndex(
        (question) => question.Id === questionId
      );
      if (index === -1) return updatedQuestions;

      if (action === "up" && updatedQuestions[index].QuestionOrder > 1) {
        // Buscar la pregunta anterior en el orden
        const previousQuestion = updatedQuestions.find(
          (q) => q.QuestionOrder === updatedQuestions[index].QuestionOrder - 1
        );
        if (previousQuestion) {
          // Intercambiar los valores de QuestionOrder
          previousQuestion.QuestionOrder += 1;
          updatedQuestions[index].QuestionOrder -= 1;
        }
      } else if (action === "down") {
        // Buscar la pregunta siguiente en el orden
        const nextQuestion = updatedQuestions.find(
          (q) => q.QuestionOrder === updatedQuestions[index].QuestionOrder + 1
        );
        if (nextQuestion) {
          // Intercambiar los valores de QuestionOrder
          nextQuestion.QuestionOrder -= 1;
          updatedQuestions[index].QuestionOrder += 1;
        }
      }

      return updatedQuestions;
    });
  };

  return (
    <div className={styles.container}>
      <div>
        <h2>Create a new interview</h2>
      </div>

      <Box className={styles.formContainer}>
        <Typography variant="h6" className={styles.title}>
          Interview name
        </Typography>
        <TextField
          label="Interview Name"
          variant="standard"
          fullWidth
          margin="normal"
          className={styles.textField}
          value={interviewName}
          onChange={(e) => setInterviewName(e.target.value)}
        />
        <TextField
          label="Description"
          variant="standard"
          fullWidth
          margin="normal"
          multiline
          className={styles.textField}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <TextField
          label="Prompt"
          variant="standard"
          fullWidth
          margin="normal"
          multiline
          className={styles.textField}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <Box className={styles.questionContainer}>
          <Typography variant="h6" className={styles.title}>
            Questions
          </Typography>
          <Fab
            color="primary"
            aria-label="add"
            className={styles.addButton}
            onClick={handleAddQuestion}
          >
            <AddIcon />
          </Fab>
        </Box>
        {showQuestionField && (
          <TextField
            label="Nombre de la Pregunta"
            variant="outlined"
            fullWidth
            margin="normal"
            className={styles.textField}
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        )}
        <Box className={styles.questionsList}>
          {questions
            .sort((a, b) => a.QuestionOrder - b.QuestionOrder)
            .map((question, index) => (
              <Paper key={question.Id} className={styles.questionItem}>
                <DragIndicatorIcon className={styles.dragIcon} />
                <Typography variant="body1" className={styles.questionText}>
                  {question.QuestionText}
                </Typography>
                <IconButton onClick={() => handleEditQuestion(question.Id)}>
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => handleDeleteQuestion(question.Id)}>
                  <DeleteIcon />
                </IconButton>
                <IconButton
                  onClick={() => handleMoveQuestion(question.Id, "up")}
                  disabled={index === 0}
                >
                  <ArrowUpwardIcon />
                </IconButton>
                <IconButton
                  onClick={() => handleMoveQuestion(question.Id, "down")}
                  disabled={index === questions.length - 1}
                >
                  <ArrowDownwardIcon />
                </IconButton>
              </Paper>
            ))}
          <Button
            variant="contained"
            color="primary"
            onClick={handleSaveInterview}
          >
            Save
          </Button>
        </Box>
      </Box>
    </div>
  );
}

export default CreateInterview;
