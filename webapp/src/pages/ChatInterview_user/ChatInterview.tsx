import { config } from "../../config";
import {
  Box,
  FormControl,
  TextField,
  IconButton,
  CircularProgress,
  Avatar,
  Divider,
} from "@mui/material";
import React, { useState, useEffect, useRef, useCallback } from "react";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import styles from "./ChatInterview.module.scss";
import { callAPI, chatIA } from "../../services/interview.service";
import { useAuthToken } from "../../hooks/useAuthToken";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import TextConverter from "../../utils/TextConverter";
import { useTranslation } from "react-i18next";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MicIcon from "@mui/icons-material/Mic";
import StopIcon from "@mui/icons-material/Stop";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

const endpoint = "https://fa-np-tl-interviewai-staging.azurewebsites.net/api";

function ChatInterview() {
  const [chatHistory, setChatHistory] = useState<
    Array<{ role: string; content: string; isComplete: boolean }>
  >([]);
  const [inputUser, setInputUser] = useState<string>("");
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [interviewData, setInterviewData] = useState<any>(null);
  const chatBoxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [searchParams] = useSearchParams();
  const interviewId = searchParams.get("interviewId");
  const [previousAnswer, setPreviousAnswer] = useState<string>("");
  const [isRecording, setIsRecording] = useState(false);
  const messageHistoryRef = useRef<Array<{ role: string; content: string }>>(
    []
  );
  const [hasTextChanged, setHasTextChanged] = useState<boolean>(false);
  const accessToken = useAuthToken();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [answer, setAnswer] = useState<string>("");
  const answerTextarea = useRef<HTMLDivElement>(null);
  const { transcript, listening, resetTranscript, isMicrophoneAvailable } =
    useSpeechRecognition();
 

  useEffect(() => {
    if (!listening && transcript !== "") {
      const newText = transcript.trim();
      setAnswer((prevAnswer) => {
        if (prevAnswer.trim().endsWith(newText)) {
          return prevAnswer;
        }
        const updatedAnswer = prevAnswer.trim() + " " + newText;
        setHasTextChanged(updatedAnswer !== previousAnswer);
        return updatedAnswer;
      });
      resetTranscript();
    }
  }, [listening, transcript, previousAnswer]);

  useEffect(() => {
    const fetchInterviewData = async () => {
      if (interviewId) {
        try {
          const options = {
            accessToken,
            method: "GET",
            endpoint: `${endpoint}/interviews?All=yes`,
          };
          const response = await callAPI(options);

          if (response) {
            const interview = response.find(
              (item: any) => item.Id.toString() === interviewId
            );

            const options2 = {
              accessToken,
              method: "GET",
              endpoint: `${endpoint}/interview?Admin=true&Uuid=${interview.Uuid}`,
            };
            const response2 = await callAPI(options2);
            console.log("response2", response2);
            setInterviewData(response2);
            const initialGreeting = t("general.admin.welcomechat", {
              interviewTitle: interview.Title,
            });
            const initialMessage = {
              role: "assistant",
              content: initialGreeting,
              isComplete: true,
            };
            setChatHistory([initialMessage]);
            messageHistoryRef.current.push(initialMessage);
          }

          // Add initial AI greeting
        } catch (error) {
          console.error("Error fetching interviews:", error);
        }
      }
    };
    fetchInterviewData();
  }, [interviewId, accessToken, endpoint]);

  const scrollToBottom = useCallback(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, scrollToBottom]);

  useEffect(() => {
    const newUserMessage = {
      role: "assistant",
      content:
        "Hi! I'm an AI interviewer who helps to gather people's opinions about different things. \nLet's discuss a few questions. This is question ${question} out of ${questions}. Try to answer in detail: our chat history will be read by a real person 😊 \nYour privacy is our priority and we are committed to protecting it every step of the way. ",
      isComplete: true,
    };
    setChatHistory((prev) => [...prev, newUserMessage]);
  }, []);

  const handleSendMessage = async () => {
    if (answer.trim() === "" || isStreaming) return;

    const newUserMessage = {
      role: "user",
      content: answer,
      isComplete: true,
    };
    setChatHistory((prev) => [...prev, newUserMessage]);
    setInputUser("");
    setAnswer("");
    setIsStreaming(true);

    try {
      const streamingMessage = {
        role: "assistant",
        content: "",
        isComplete: false,
      };
      setChatHistory((prev) => [...prev, streamingMessage]);

      messageHistoryRef.current.push(newUserMessage);

      let accumulatedResponse = "";

      const systemMessage =
        "Please limit your responses to answering the user's questions based solely on the context of the interview that has been provided to you. Do not provide information or opinions outside of this specific interview context. Be friendly and highly professional in your responses. If the user asks for information unrelated to the interview or requests something outside the scope of the interview, kindly inform them that you cannot respond to that and politely redirect them to ask questions about the interview.";

      await chatIA(
        inputUser,
        interviewData,
        messageHistoryRef.current,
        (response: string) => {
          accumulatedResponse += response;
          setChatHistory((prev) => {
            const updatedHistory = [...prev];
            updatedHistory[updatedHistory.length - 1] = {
              role: "assistant",
              content: accumulatedResponse,
              isComplete: false,
            };
            return updatedHistory;
          });
        },
        setIsStreaming,
        systemMessage
      );

      console.log("response", accumulatedResponse);

      setChatHistory((prev) => {
        const updatedHistory = [...prev];
        updatedHistory[updatedHistory.length - 1] = {
          role: "assistant",
          content: accumulatedResponse,
          isComplete: true,
        };
        return updatedHistory;
      });

      const finalAssistantMessage = {
        role: "assistant",
        content: accumulatedResponse,
      };
      messageHistoryRef.current.push(finalAssistantMessage);

      if (messageHistoryRef.current.length > 20) {
        messageHistoryRef.current = messageHistoryRef.current.slice(-20);
      }
    } catch (error) {
      console.error("Error in chat:", error);
      const errorMessage = {
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        isComplete: true,
      };
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setIsStreaming(false);
      if (inputRef.current) {
        inputRef.current.focus();
      }
      scrollToBottom();
    }
  };

  const renderChatMessage = useCallback(
    (
      message: { role: string; content: string; isComplete: boolean },
      index: number
    ) => {
      const isUser = message.role === "user";
      return (
        <Box
          key={index}
          sx={{
            display: "flex",
            justifyContent: isUser ? "flex-end" : "flex-start",
            alignItems: "flex-end",
            mb: 2,
          }}
        >
          {!isUser ? (
            <Avatar
              alt="AI"
              src="/ai-avatar.png" // or leave empty for initials
              sx={{ width: 32, height: 32, mr: 1 }}
            />
          ) : (
            <Avatar
              alt="USER"
              src="/ai-avatar.png" // or leave empty for initials
              sx={{ width: 32, height: 32, mr: 1 }}
            />
          )}
          {/* <div
                style={{
                  fontWeight: "bold",
                  display: "flex",
                  alignContent: "center",
                  marginRight: "10px",
                }}
              >
                {message.role === "assistant" ? "Assistant:" : "User:"}
              </div> */}
          {!message.isComplete ? (
            <Box
              sx={{
                backgroundColor: isUser ? "#7dafff" : "#f2f2f2",
                color: isUser ? "white" : "black",
                borderRadius: 3,
                px: 2,
                maxWidth: "70%",
              }}
            >
              <TextConverter text={message.content} />
              <CircularProgress size={10} style={{ marginLeft: "5px" }} />
            </Box>
          ) : (
            <Box
              sx={{
                backgroundColor: isUser ? "#7dafff" : "#f2f2f2",
                color: isUser ? "white" : "black",
                borderRadius: 3,
                px: 2,
                maxWidth: "70%",
                textAlign: "start",
              }}
            >
              <TextConverter text={message.content} />
            </Box>
          )}
        </Box>
      );
    },
    []
  );

  const handleGoBack = () => {
    navigate("/my-dashboard");
  };

  const handleStartRecording = () => {
    if (!listening && isMicrophoneAvailable) {
      resetTranscript();
      SpeechRecognition.startListening({
        language: "es-CO",
        continuous: true,
      });
    } else {
      SpeechRecognition.stopListening();
    }

    setIsRecording(true);
  };
  const handleStopRecording = () => {
    setIsRecording(false);
    SpeechRecognition.stopListening();
  };

  const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setAnswer(newValue);
    setHasTextChanged(newValue !== previousAnswer);
  };

  return (
    <section className={styles.container}>
      <div className={styles.container_center}>
        <Box className={styles.chat} sx={{ height: "85%" }}>
          <FormControl
            fullWidth
            sx={{ height: "100%", alignItems: "flex-start" }}
          >
            <TextField
              value=""
              variant="outlined"
              multiline
              fullWidth
              inputProps={{
                style: {
                  height: "100%",
                  overflowY: "auto",
                  whiteSpace: "pre-wrap",
                  border: "none",
                },
              }}
              sx={{
                height: "100%",
                "& .MuiInputBase-root": {
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                },
                "& .MuiOutlinedInput-root": {
                  height: "100%",
                  "& fieldset": {
                    border: "none", // 👈 THIS REMOVES THE OUTLINE BORDER
                  },
                },
                "& .MuiOutlinedInput-input": {
                  height: "100% !important",
                  overflowY: "auto !important",
                },
              }}
              InputProps={{
                readOnly: true,
                inputComponent: () => (
                  <div
                    ref={chatBoxRef}
                    style={{
                      height: "100%",
                      overflowY: "auto",
                      padding: "16px",
                      width: "100%",
                      scrollBehavior: "smooth",
                      display: "flex",
                      flexDirection: "column-reverse",
                    }}
                  >
                    <div>
                      {chatHistory.map((message, index) =>
                        renderChatMessage(message, index)
                      )}
                    </div>
                  </div>
                ),
              }}
            />
          </FormControl>
        </Box>
        <div
          className={styles.container_input}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            padding: "8px 16px",
            borderTop: "1px solid #e0e0e0",
            backgroundColor: "white",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            {isRecording ? (
              <IconButton color="error" onClick={handleStopRecording}>
                <StopIcon />
              </IconButton>
            ) : (
              <IconButton color="primary" onClick={handleStartRecording}>
                <MicIcon />
              </IconButton>
            )}
          </div>
          <Divider orientation="vertical" flexItem />
          <TextField
            value={answer}
            onChange={handleAnswerChange}
            variant="outlined"
            multiline
            inputProps={{ cols: 40, ref: inputRef }}
            fullWidth
            placeholder="Start typing.."
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            disabled={isStreaming}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  border: "none", // 👈 removes the border!
                },
              },
            }}
          />
          <div
            className={styles.icon}
            onClick={handleSendMessage}
            style={{
              opacity: isStreaming ? 0.5 : 1,
              cursor: isStreaming ? "not-allowed" : "pointer",
            }}
          >
            <SendOutlinedIcon color="primary" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChatInterview;
