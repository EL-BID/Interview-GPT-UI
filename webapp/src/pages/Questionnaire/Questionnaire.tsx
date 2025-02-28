import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { IQuestion } from "../../models/IQuestion";
import {
  Box,
  Button,
  IconButton,
  LinearProgress,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { saveAnswer } from "../../store/slices/answerQuestionSlice";

import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import { Pause, PlayArrow, DeleteOutlineOutlined } from "@mui/icons-material";

import SendIcon from "@mui/icons-material/Send";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import styles from "./Questionnaire.module.scss";

import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import prompts from "../../services/prompts.json";
import { fetchQuestions } from "../../store/slices/questionsSlice";
import { IInterviewState } from "../../models/IInterviewState";
import {
  callAPI,
  generateInterviewGPT,
} from "../../services/interview.service";
import { useTranslation } from "react-i18next";
import { replacePrompts } from "../../services/replacePrompts";
import { QuestionStore } from "../../context/questionContext";
import { responseStore } from "../../context/responseContext";
import { IAnswerData } from "../../models/IAnswer";
import { useAuthToken } from "../../hooks/useAuthToken";
import { AppRoutesProps } from "../../routes/AppRoutes";
import UpperBar from "../../components/UpperBar";
import FeedbackSlider from "../../components/FeedbackSlider/FeedbackSlider";
import { set } from "date-fns";

const Questions: React.FC<AppRoutesProps> = ({
  darkMode,
  setDarkMode,
  hideQuestions,
}) => {
  const navigate = useNavigate();
  const uuidMatch = location.pathname.match(/([a-f0-9\-]+)\/questions\/\d+$/);
  const uuid = uuidMatch ? uuidMatch[1] : "ID not found";

  const [searchParams] = useSearchParams();
  const invitationCode = searchParams.get("invitationCode");
  const { t } = useTranslation();
  const { transcript, listening, resetTranscript, isMicrophoneAvailable } =
    useSpeechRecognition();

  const [answer, setAnswer] = useState<string>("");
  const [storedAnswers, setStoredAnswers] = useState<{ [key: number]: any }>(
    {}
  );
  const answerTextarea = useRef<HTMLDivElement>(null);
  const isSmall = useMediaQuery("(max-width:960px)");
  const [isDisabled, setIsDisabled] = useState(true);
  const [feedback, setFeedback] = useState<string>("");
  const [showFeedback, setShowFeedback] = useState<boolean>(false);

  const [wasQuestionAnswered, setwasQuestionAnswered] =
    useState<boolean>(false);

  const accessToken = useAuthToken();

  const {
    currentQuestion,
    currentQuestionIndex,
    sessionId,
    questions,
    setCurrentQuestionIndex,
    setCurrentQuestion,
  } = useContext(QuestionStore);

  const { responses, updateAnswer } = useContext(responseStore);

  const createAnswer = useCallback(
    (responseText: string): IAnswerData => ({
      InvitationCode: invitationCode || "",
      SessionId: sessionId,
      ResponseText: responseText,
      InterviewQuestionId: currentQuestion?.Id || 0,
    }),
    [invitationCode, sessionId, currentQuestion?.Id]
  );

  useEffect(() => {
    if (
      currentQuestion &&
      currentQuestion.Id !== undefined &&
      responses[currentQuestion.Id]?.ResponseText !== answer
    ) {
      const savedResponse = responses[currentQuestion.Id]?.ResponseText || "";
      setAnswer(savedResponse);
    }
  }, [currentQuestion, responses]);

  const handleNextQuestion = async () => {
    if (!currentQuestion?.Id) return;
    resetTranscript();

    if (currentQuestionIndex < (questions.length || 0) - 1) {
      setFeedback("");
      setShowFeedback(false);
      if (invitationCode) {
        navigate(
          `/public/${uuid}/questions/${
            currentQuestionIndex + 2
          }?invitationCode=${invitationCode}`
        );
      } else if (accessToken) {
        navigate(`/${uuid}/questions/${currentQuestionIndex + 2}`);
      }

      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentQuestion(questions[currentQuestionIndex + 1]);
      const newAnswer = createAnswer(answer);
      await updateAnswer(currentQuestion.Id, newAnswer);
    } else {
      const newAnswer = createAnswer(answer);
      await updateAnswer(currentQuestion.Id, newAnswer);
      if (invitationCode) {
        navigate(`/public/${uuid}/Result?invitationCode=${invitationCode}`);
      } else if (accessToken) {
        navigate(`/${uuid}/Result`);
      }
    }
  };

  const goBack = () => {
    if (!currentQuestion) return;
    const savedResponse = responses[currentQuestion.Id]?.ResponseText || "";
    setAnswer(savedResponse);
    setFeedback("");
    setShowFeedback(false);
    setCurrentQuestionIndex(currentQuestionIndex - 1);
    setCurrentQuestion(questions[currentQuestionIndex - 1]);
    navigate(-1);
    const newAnswer = createAnswer(answer);
    try {
      updateAnswer(currentQuestion.Id, newAnswer);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSpeak = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-419";
      window.speechSynthesis.speak(utterance);
      return null;
    } else {
      alert("Lo siento, tu navegador no soporta esta característica.");
    }
  };
  useEffect(() => {
    if (!listening && transcript !== "") {
      setAnswer((answer) => answer + " " + transcript);
      handleGenerateFeedback();
    }
  }, [listening]);

  const handleGenerateFeedback = async () => {
    if (feedback !== "") {
      setFeedback("");
    }
    await generateInterviewGPT(
      replacePrompts(prompts.generateAnswerFeedback, {
        question: currentQuestion?.QuestionText || "",
        answer,
      }),
      (response: any) => {
        setFeedback(response);
        setShowFeedback(true);
      },
      () => {}
    );
    if (feedback.includes("La pregunta fue respondida correctamente.")) {
      setwasQuestionAnswered(true);
    }
  };

  return (
    <>
      <UpperBar
        hideQuestions={hideQuestions}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <div
        className={styles.container}
        style={isSmall ? { height: "85dvh" } : {}}
      >
        <div
          className={styles.container_center}
          style={isSmall ? { justifyContent: "space-between" } : {}}
        >
          <div
            style={{ marginBottom: "40px", marginTop: "20px", width: "100%" }}
          >
            <LinearProgress
              variant="determinate"
              value={(100 / questions.length) * (currentQuestionIndex + 1)}
            />
            <br></br>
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

            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              {t("general.question")} {currentQuestionIndex + 1}
            </Typography>
            <p style={{ margin: 0 }}>
              {currentQuestionIndex + 1}
              {t("general.progress")}
              {questions.length}
            </p>

            <h2>
              {currentQuestion?.QuestionText}{" "}
              <IconButton
                onClick={() => handleSpeak(currentQuestion?.QuestionText || "")}
              >
                <HeadphonesOutlinedIcon />{" "}
              </IconButton>
            </h2>
          {/* <p>{t("general.useMic")}</p> */}
            <Box
              display={"flex"}
              //justifyContent={"space-between"}
              margin={"0 auto"}
              maxWidth={"400px"}
              width={"80%"}
            >
              <Button
                variant="text"
                sx={{ width: "70%", borderRadius: "20px" }}
                className={
                  listening
                    ? styles.button_stoprecording
                    : styles.button_recording
                }
                onClick={() => {
                  if (!listening && isMicrophoneAvailable)
                    SpeechRecognition.startListening({
                      language: "es-CO",
                    });
                  else {
                    SpeechRecognition.stopListening();
                  }
                }}
                startIcon={
                  listening ? (
                    <Pause className={styles.icon_button} />
                  ) : (
                    <PlayArrow className={styles.icon_button} />
                  )
                }
              >
                {listening ? t("general.recording") : t("general.capture")}
              </Button>
              <IconButton
                onClick={() => {
                  setAnswer("");
                  setShowFeedback(false);
                  setFeedback("");
                  resetTranscript();
                }}
              >
                <DeleteOutlineOutlined />
              </IconButton>
            </Box>
            <br></br>
            <TextField
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              variant="outlined"
              multiline
              minRows={5}
              maxRows={12}
              inputProps={{ cols: 40 }}
              fullWidth
              inputRef={answerTextarea}
              sx={{ 
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px'
                }
              }}
            />
          </div>

          {/* {feedback !== "" ? (
            <TextField
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              variant="outlined"
              multiline
              minRows={3}
              maxRows={7}
              style={{ marginTop: "20px" }}
              inputProps={{ cols: 40 }}
              inputRef={answerTextarea}
              fullWidth
            ></TextField>
          ) : null} */}

          <Button
            variant="contained"
            onClick={
              feedback !== "" ? handleNextQuestion : handleGenerateFeedback
            }
            disabled={
              currentQuestion?.IsRequired
                ? answer.length > 0
                  ? false
                  : true
                : false
            }
            sx={{
              width: "90%",
              maxWidth: "400px",
              backgroundColor: isDisabled ? "lightgray" : "primary.main",
              "&:hover": {
                backgroundColor: isDisabled ? "lightgray" : "primary.dark",
              },
            }}
          >
            {t(
              `general.${
                currentQuestionIndex < (questions.length || 0) - 1
                  ? "next"
                  : "generate"
              }`
            )}
          </Button>
          <FeedbackSlider
            isVisible={showFeedback}
            feedback={feedback}
            onNext={handleNextQuestion}
            onEdit={() => {
              if (answerTextarea.current) {
                answerTextarea.current.focus();
              }
              setShowFeedback(false);
            }}
          />
          {/* {feedback !== "" &&
            !currentQuestion?.IsRequired &&
            !wasQuestionAnswered ? (
              <Button
                variant="contained"
                onClick={handleNextQuestion}
                disabled={
                  currentQuestion?.IsRequired
                    ? answer.length > 0
                      ? false
                      : true
                    : false
                }
                sx={{
                  backgroundColor: isDisabled ? "lightgray" : "primary.main",
                  "&:hover": {
                    backgroundColor: isDisabled ? "lightgray" : "primary.dark",
                  },
                }}
              >
                {t("general.next")}
              </Button>
            ) : null} */}
        </div>
      </div>
    </>
  );
};

export default Questions;
