import { Box, Button } from '@mui/material';
import React from 'react'
import { useNavigate } from 'react-router-dom';
import styles from "./PreQuestionnaire.module.scss";
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import KeyboardVoiceOutlinedIcon from '@mui/icons-material/KeyboardVoiceOutlined';

function PreQuestionnaire() {
    const navigate = useNavigate();

    const goBack = () => {
        navigate(-1);
    };

    const startInterview = () => {
        navigate('/questions/1');
    };

    return (
        <div className={styles.container}>
            <div className={styles.container_center}>
                <h2>Instructions</h2>
                <p>Thank you for taking the time to fill out our questionnaire.
                    Rest assured, your data will not be stored; it will only be used to help us structure the information from the responses.
                    You can listen to the questions by clicking  <HeadphonesOutlinedIcon />    ,   and you will be able to record your answers <KeyboardVoiceOutlinedIcon />   .</p>
                <Box
                    sx={{
                        bottom: 0,
                        left: 0,
                        right: 0,
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-evenly',
                        p: 2
                    }}
                >
                    <Button className={styles.buttonBack} variant="outlined" onClick={goBack}>Back</Button>
                    <Button variant="contained" onClick={startInterview}>Next</Button>
                </Box>
            </div>
        </div>
    )
}

export default PreQuestionnaire