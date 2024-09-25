import { config } from "../../config";
import {
  Box,
  FormControl,
  TextField,
  IconButton,
  CircularProgress,
} from "@mui/material";
import React, { useState, useEffect, useRef } from "react";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import styles from "./ChatInterview.module.scss";
import { callAPI } from "../../services/interview.service";
import { useAuthToken } from "../../hooks/useAuthToken";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
  HumanMessagePromptTemplate,
  SystemMessagePromptTemplate,
} from "@langchain/core/prompts";
import { RunnableWithMessageHistory } from "@langchain/core/runnables";
import { ChatMessageHistory } from "langchain/stores/message/in_memory";
import { AzureChatOpenAI } from "@langchain/openai";
import { useNavigate, useSearchParams } from "react-router-dom";
import TextConverter from "../../utils/TextConverter";
import { useTranslation } from "react-i18next";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const endpoint = "https://fa-np-tl-interviewai.azurewebsites.net/api";

function ChatInterview() {
  const [chatHistory, setChatHistory] = useState<string[]>([]);
  const [inputUser, setInputUser] = useState<string>("");
  const [chainWithHistory, setChainWithHistory] = useState<any>(null);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [interviewData, setInterviewData] = useState<any>(null);
  const chatBoxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [searchParams] = useSearchParams();
  const interviewId = searchParams.get("interviewId");
  const messageHistoryRef = useRef(new ChatMessageHistory());
  const accessToken = useAuthToken();
  const navigate = useNavigate();
  const { t } = useTranslation();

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

          const interview = response.find(
            (item: any) => item.Id.toString() === interviewId
          );
          console.log("interview", interview);
          setInterviewData(interview);

          // Add initial AI greeting
          const initialGreeting = `AI: ${t("general.admin.welcomechat", {
            interviewTitle: interview.Title,
          })}`;
          setChatHistory([initialGreeting]);
          await messageHistoryRef.current.addAIMessage(
            initialGreeting.slice(4)
          );
        } catch (error) {
          console.error("Error fetching interviews:", error);
        }
      }
    };
    fetchInterviewData();
  }, [interviewId, accessToken]);

  useEffect(() => {
    const setupChain = async () => {
      if (!interviewData) return;
      console.log("interviewData", interviewData);
      const prompt = ChatPromptTemplate.fromMessages([
        SystemMessagePromptTemplate.fromTemplate(
          "You're an assistant who's good at answering questions. Always consider the chat history when answering. Here's the context for this interview: {context}"
        ),
        new MessagesPlaceholder("history"),
        HumanMessagePromptTemplate.fromTemplate("{question}"),
      ]);

      const model = new AzureChatOpenAI({
        openAIApiKey: config.AZURE_OPENAI_API_KEY,
        openAIApiVersion: config.AZURE_OPENAI_API_VERSION,
        deploymentName: config.AZURE_DEPLOYMENT_NAME,
        azureOpenAIApiInstanceName: config.AZURE_OPENAI_API_INSTANCE_NAME,
        openAIBasePath: config.AZURE_OPENAI_API_BASE_PATH,
        streaming: true,
      });

      const chain = prompt.pipe(model);

      const newChainWithHistory = new RunnableWithMessageHistory({
        runnable: chain,
        getMessageHistory: () => messageHistoryRef.current,
        inputMessagesKey: "question",
        historyMessagesKey: "history",
      });

      setChainWithHistory(newChainWithHistory);
    };
    setupChain();
  }, [interviewData]);

  const scrollToBottom = () => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const handleSendMessage = async () => {
    if (inputUser.trim() === "" || !chainWithHistory || isStreaming) return;

    const newHumanMessage = `Human: ${inputUser}`;
    setChatHistory((prev) => [...prev, newHumanMessage]);
    setInputUser("");
    setIsStreaming(true);

    try {
      let streamedResponse = "AI: ...";
      setChatHistory((prev) => [...prev, streamedResponse]);

      await messageHistoryRef.current.addUserMessage(inputUser);

      const result = await chainWithHistory.stream(
        {
          question: inputUser,
          context: JSON.stringify(interviewData),
        },
        {
          configurable: {
            sessionId: "temp_session",
          },
        }
      );

      for await (const chunk of result) {
        if (chunk.content) {
          streamedResponse =
            streamedResponse === "AI: ..." ? "AI: " : streamedResponse;
          streamedResponse += chunk.content;
          setChatHistory((prev) => [...prev.slice(0, -1), streamedResponse]);
          scrollToBottom();
        }
      }

      await messageHistoryRef.current.addAIMessage(streamedResponse.slice(4));

      const messages = await messageHistoryRef.current.getMessages();
      if (messages.length > 20) {
        messageHistoryRef.current = new ChatMessageHistory(messages.slice(-20));
      }
    } catch (error) {
      console.error("Error in chat:", error);
      const errorMessage =
        "AI: Sorry, I encountered an error. Please try again.";
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setIsStreaming(false);
      if (inputRef.current) {
        inputRef.current.focus();
      }
      scrollToBottom();
    }
  };

  const renderChatMessage = (message: string, index: number) => {
    let sender, content;
    if (message.startsWith("AI:")) {
      sender = "AI";
      content = message.slice(3).trim();
    } else {
      const firstSpaceIndex = message.indexOf(" ");
      sender = message.slice(0, firstSpaceIndex);
      content = message.slice(firstSpaceIndex + 1).trim();
    }
    return (
      <div key={index} style={{ textAlign: "left", marginBottom: "10px" }}>
        {sender === "AI" ? (
          <span style={{ display: "flex", alignItems: "baseline" }}>
            <div
              style={{
                fontWeight: "bold",
                display: "flex",
                alignContent: "center",
                marginRight: "10px",
              }}
            >
              AI:
            </div>
            {content === "..." ? (
              <CircularProgress size={20} />
            ) : (
              <TextConverter text={content} />
            )}
          </span>
        ) : (
          <span style={{ display: "flex", alignItems: "center" }}>
            <span
              style={{
                fontWeight: "bold",
                display: "flex",
                alignContent: "center",
                marginRight: "10px",
              }}
            >
              {sender}
            </span>
            {content}
          </span>
        )}
      </div>
    );
  };

  const handleGoBack = () => {
    navigate("/my-dashboard");
  };

  return (
    <section className={styles.container}>
      <div className={styles.container_center}>
        <IconButton
          sx={{ position: "absolute", left: "130px" }}
          onClick={handleGoBack}
        >
          <ArrowBackIcon />
        </IconButton>
        <h3>Chat Interview GPT</h3>
        <Box className={styles.chat} sx={{ height: "90%" }}>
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
        <div className={styles.container_input}>
          <TextField
            value={inputUser}
            onChange={(e) => setInputUser(e.target.value)}
            variant="outlined"
            multiline
            inputProps={{ cols: 40, ref: inputRef }}
            fullWidth
            placeholder="Ask a question about the interview"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            disabled={isStreaming}
          />
          <div
            className={styles.icon}
            onClick={handleSendMessage}
            style={{
              opacity: isStreaming ? 0.5 : 1,
              cursor: isStreaming ? "not-allowed" : "pointer",
            }}
          >
            <SendOutlinedIcon />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChatInterview;
