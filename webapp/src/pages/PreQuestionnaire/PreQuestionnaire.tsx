import { Box, Button } from '@mui/material';
import React from 'react'
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./PreQuestionnaire.module.scss";
import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import KeyboardVoiceOutlinedIcon from "@mui/icons-material/KeyboardVoiceOutlined";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

function PreQuestionnaire() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const invitationCode = searchParams.get("invitationCode");

  const uuid = useSelector((state: RootState) => state.uuidData.uuid);

  const goBack = () => {
    navigate(-1);
  };

  const startInterview = () => {
    navigate(`/${uuid}/questions/1?invitationCode=${invitationCode}`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.container_center}>
        <h2>Instructions</h2>
        <p>
          Thank you for taking the time to fill out our questionnaire. Rest
          assured, your data will not be stored; it will only be used to help us
          structure the information from the responses. You can listen to the
          questions by clicking <HeadphonesOutlinedIcon /> , and you will be
          able to record your answers <KeyboardVoiceOutlinedIcon /> .
        </p>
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
          <Button variant="contained" onClick={startInterview}>
            Next
          </Button>
        </Box>
      </div>
    </div>
  );
}

export default PreQuestionnaire