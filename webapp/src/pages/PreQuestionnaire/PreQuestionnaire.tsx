import { Box, Button } from "@mui/material";
import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./PreQuestionnaire.module.scss";
import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import KeyboardVoiceOutlinedIcon from "@mui/icons-material/KeyboardVoiceOutlined";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { useTranslation } from "react-i18next";
import { loginRequest } from "../../authConfig";
import { useAuthToken } from '../../hooks/useAuthToken';
import { useDispatch } from "react-redux";
import { fetchQuestions } from "../../store/slices/questionsSlice";
import { IInterviewState } from "../../models/IInterviewState";
import { AppRoutesProps } from "../../routes/AppRoutes";
import UpperBar from "../../components/UpperBar";

const PreQuestionnaire: React.FC<AppRoutesProps> = ({
  hideQuestions,
  darkMode,
  setDarkMode,
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const invitationCode = searchParams.get("invitationCode");
  const accessToken = useAuthToken();
  const uuidMatch = location.pathname.match(/([a-f0-9\-]+)/);
  const uuid = uuidMatch ? uuidMatch[1] : "ID not found";
  const { t } = useTranslation();
  const goBack = () => {
    navigate(-1);
  };

  const dispatch = useDispatch();
  
console.log('uuid', uuid)
  const startInterview = () => {
    if (uuid !== null && invitationCode !== null) {
      navigate(`/public/${uuid}/questions/1?invitationCode=${invitationCode}`);
      /* dispatch(fetchQuestions({ uuid, invitationCode })) */
    }
    else if(uuid !== null &&  accessToken){
      navigate(`/${uuid}/questions/1`);
    }
  };

  return (
    <>
      <UpperBar
        hideQuestions={hideQuestions}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <div className={styles.container}>
        <div className={styles.container_center}>
          <h2> {t("general.instrucc")} </h2>
          <p>
            {t("general.instruccTextThank1")} <HeadphonesOutlinedIcon />{" "}
            {t("general.instruccTextThank2")} <KeyboardVoiceOutlinedIcon /> .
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
              {t("general.back")}
            </Button>
            <Button variant="contained" onClick={startInterview}>
              {t("general.next")}
            </Button>
          </Box>
        </div>
      </div>
    </>
  );
};

export default PreQuestionnaire;
