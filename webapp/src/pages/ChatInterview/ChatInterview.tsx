import { config } from "../../config";
import { Box, FormControl, TextField } from "@mui/material";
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
import { useSearchParams } from "react-router-dom";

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

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleSendMessage = async () => {
    if (inputUser.trim() === "" || !chainWithHistory || isStreaming) return;

    const newHumanMessage = `Human: ${inputUser}`;
    setChatHistory((prev) => [...prev, newHumanMessage]);
    setInputUser("");
    setIsStreaming(true);

    try {
      let streamedResponse = "AI: ";
      setChatHistory((prev) => [...prev, streamedResponse]);

      // Add the new human message to the message history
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
          streamedResponse += chunk.content;
          setChatHistory((prev) => [...prev.slice(0, -1), streamedResponse]);
        }
      }

      // Add the AI's response to the message history
      await messageHistoryRef.current.addAIMessage(streamedResponse.slice(4));

      // Keep only the last 20 messages in the history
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
    }
  };

  return (
    <section className={styles.container}>
      <div className={styles.container_center}>
        <h3>Chat Interview GPT</h3>
        <Box className={styles.chat} sx={{ height: "100vh" }}>
          <FormControl fullWidth sx={{ height: "100%" }}>
            <TextField
              value={chatHistory.join("\n\n")}
              variant="outlined"
              multiline
              fullWidth
              inputProps={{
                ref: chatBoxRef,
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
            placeholder="Ask a question about gender and climate change"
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
