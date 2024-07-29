import React, { useState } from 'react'

import styles from "./CreateInterview.module.scss";
import { Box, Fab, IconButton, Paper, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { IQuestion } from '../../models/IQuestion';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';




function CreateInterview() {
    const [showQuestionField, setShowQuestionField] = useState(false);
    const [newQuestion, setNewQuestion] = useState<string>();




    const [questions, setQuestions] = useState<IQuestion[]>([
        {
            "Id": 1,
            'InterviewId': 1,
            'QuestionText': 'Question 1',
            'QuestionOrder': 1,
            'IsRequired': true
        }
    ])

    const handleAddQuestion = () => {
        setShowQuestionField(true);
    }

    const handleEditQuestion = (questionid: number) => {

    }

    const handleDeleteQuestion = (questionid: number) => {

    }

    const handleMoveQuestion = (questionid: number, action: string) => {

    }

    return (
        <div className={styles.container}>
            <div >
                <h2>Create a new interview</h2>
            </div>

            <Box className={styles.formContainer}>
                <Typography variant="h6" className={styles.title}>
                    Interview name
                </Typography>
                <TextField
                    label="Description"
                    variant="standard"
                    fullWidth
                    margin="normal"
                    multiline
                    className={styles.textField}
                />
                <TextField
                    label="Prompt"
                    variant="standard"
                    fullWidth
                    margin="normal"
                    multiline
                    className={styles.textField}
                />
                <TextField
                    label="Model"
                    variant="standard"
                    fullWidth
                    margin="normal"
                    className={styles.textField}
                />

                <Box className={styles.questionContainer}>
                    <Typography variant="h6" className={styles.title}>
                        Questions
                    </Typography>
                    <Fab color="primary" aria-label="add" className={styles.addButton} onClick={handleAddQuestion}>
                        <AddIcon />
                    </Fab>
                </Box>
                <TextField
                    label="Nombre de la Pregunta"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    className={styles.textField}
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                />
                <Box className={styles.questionsList}>
                {questions.sort((a, b) => a.QuestionOrder - b.QuestionOrder).map((question, index) =>
                    <Paper key={question.Id} className={styles.questionItem} >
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
                        <IconButton onClick={() => handleMoveQuestion(question.Id, 'up')} disabled={index === 0}>
                            <ArrowUpwardIcon />
                        </IconButton>
                        <IconButton onClick={() => handleMoveQuestion(question.Id, 'down')} disabled={index === questions.length - 1}>
                            <ArrowDownwardIcon />
                        </IconButton>
                    </Paper>)}
                    </Box>
            </Box>
        </div>

    )
}

export default CreateInterview