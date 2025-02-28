import { Box, Button, SvgIcon, Typography } from "@mui/material";
import React, { useContext, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./PreQuestionnaire.module.scss";
import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import KeyboardVoiceOutlinedIcon from "@mui/icons-material/KeyboardVoiceOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { useTranslation } from "react-i18next";
import { loginRequest } from "../../authConfig";
import { useAuthToken } from "../../hooks/useAuthToken";
import { useDispatch } from "react-redux";
import { fetchQuestions } from "../../store/slices/questionsSlice";
import { IInterviewState } from "../../models/IInterviewState";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { AppRoutesProps } from "../../routes/AppRoutes";
import UpperBar from "../../components/UpperBar";
import FeedbackIcon from "../../assets/FeedbackIcon";
import { QuestionStore } from "../../context/questionContext";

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
    if (step === "instructions") {
      setStep("welcome");
    } else {
      navigate(-1);
    }
  };
  const [step, setStep] = useState<"welcome" | "instructions">("welcome");

  const dispatch = useDispatch();

  const { welcomeMessage, welcomeTitle } = useContext(QuestionStore);

  const startInterview = () => {
    if (uuid !== null && invitationCode !== null) {
      navigate(`/public/${uuid}/questions/1?invitationCode=${invitationCode}`);
      /* dispatch(fetchQuestions({ uuid, invitationCode })) */
    } else if (uuid !== null && accessToken) {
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
          <Button
            variant="text"
            sx={{
              position: "absolute",
              backgroundColor: "transparent",
              border: "none",
              boxShadow: "none",
              left: 0,
              "&:hover": {
                backgroundColor: "transparent",
              },
            }}
          >
            <ArrowBackIcon onClick={goBack} sx={{ color: "#000" }} />
          </Button>
          {step === "welcome" ? (
            <>
              <h2>
                {welcomeTitle !== null ? welcomeTitle : t("general.welcome")}
              </h2>
              <p>
                {welcomeMessage !== null
                  ? welcomeMessage
                  : t("general.welcomeText")}
              </p>
              <Button
                variant="contained"
                sx={{
                  width: "60%",
                  borderRadius: "20px",
                  padding: "15px 0px",
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
                onClick={() => {
                  setStep("instructions");
                }}
              >
                <Typography variant="body2">
                  {t("general.startInterview")}
                </Typography>
              </Button>
            </>
          ) : (
            <>
              <p style={{ padding: "40px", textAlign:"start" }}>
              {`Thank you for completing our questionnaire!`}<br></br>

  {`Your data won't be stored—it's only used for organizing and analyzing responses.`}<br></br><br></br>

{`🔊 Click to listen to the questions.`}<br></br>
{`🎤 Click to record your answers.`}<br></br><br></br>

{`Feedback: After responding, use the validation button for instant feedback to refine your answers.`}
              </p>

           

              {/* Instructions heading 
              <h2> {t("general.instrucc")} </h2>

              <p>{t("general.instruccTextThank1")}</p>

              <p>{t("general.instruccTextThank2")}</p>
              <p>
                {t("general.instruccTextThank3")} <HeadphonesOutlinedIcon />{" "}
                {t("general.instruccTextThank4")} <KeyboardVoiceOutlinedIcon />{" "}*/}


              {/* <p>
                <FeedbackIcon />
                {t("general.instruccTextThank5")}
              </p>*/}
              <Button
                variant="contained"
                sx={{
                  width: "60%",
                  borderRadius: "20px",
                  padding: "15px 0px",
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
                onClick={startInterview}
              >
                <CheckIcon fontSize="small" />{" "}
                <Typography variant="body2">{t("general.ready")}</Typography>
              </Button>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default PreQuestionnaire;
