import React, { useState, useEffect, useContext } from "react";
import styles from "./CreateInterview.module.scss";
import {
  Box,
  Fab,
  IconButton,
  Paper,
  TextField,
  Typography,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Tooltip,
  Autocomplete,
  Avatar,
  Stepper,
  Step,
  StepLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Card,
  CardActionArea,
  CardContent,
  Switch,
  FormGroup,
  FormControlLabel,
  Checkbox,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  Snackbar,
  Alert,
  SnackbarCloseReason,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { IQuestion } from "../../models/IQuestion";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { callAPI } from "../../services/interview.service";
import { useAuthToken } from "../../hooks/useAuthToken";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { createData } from "../../utils/tableUtil";
import { useTranslation } from "react-i18next";
import { Menu } from "@mui/icons-material";
import DrawerWrapper from "../../components/DrawerWrapper/DrawerWrapper";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ConfirmationDialog from "../../components/ConfirmationDialog";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import { QuestionStore } from "../../context/questionContext";
import { generateInterviewGPT } from "../../services/interview.service";

function CreateInterview() {
  const [showQuestionField, setShowQuestionField] = useState(false);
  const [newQuestion, setNewQuestion] = useState<string>("");

  const [questions, setQuestions] = useState<IQuestion[]>([]);
  const [interviewName, setInterviewName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [prompt, setPrompt] = useState<string>("");
  const [emails, setEmails] = useState<string[]>([]);
  const [emailInput, setEmailInput] = useState<string>("");
  const [existingInvitations, setExistingInvitations] = useState<any[]>([]);
  const [interviewUuid, setInterviewUuid] = useState<string | null>(null);
  const [existingQuestions, setExistingQuestions] = useState<IQuestion[]>([]);
  const [editQuestionId, setEditQuestionId] = useState<number | null>(null);
  const [editedQuestionText, setEditedQuestionText] = useState<string>("");
  const [openDialog, setOpenDialog] = React.useState(false);
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set<number>());
  const [selectedCard, setSelectedCard] = React.useState(0);
  const [checkedCcustom, setCheckedCcustom] = useState<boolean>(false);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [isMandatory, setIsMandatory] = useState(false);
  const [requireAuth, setRequireAuth] = useState(false);
  const [welcomeTitle, setWelcomeTitle] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [completedTitle, setCompletedTitle] = useState("");
  const [completedMessage, setCompletedMessage] = useState("");

  const [question, setQuestion] = useState<string>("");

  const [open, setOpen] = useState<boolean>(false);
  const [openAlert, setOpenAlert] = React.useState(false);
  const accessToken = useAuthToken();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const interviewId = searchParams.get("interviewId");
  const viewOnly = searchParams.get("viewOnly") === "true";
  const endpoint = "https://fa-np-tl-interviewai-staging.azurewebsites.net/api";

  const steps = ["General Description", "Set Questions", "Send Invitations"];

  const [statusInterview, setStatusInterview] = React.useState<string>("");

  const [refinedPrompt, setRefinedPrompt] = useState<string>("");
  const [isRefining, setIsRefining] = useState<boolean>(false);

  const handleChangeStatus = (event: SelectChangeEvent) => {
    console.log("value", event.target.value);
    console.log("name", event.target.name);
    setStatusInterview(event.target.value);
  };

  const { t } = useTranslation();

  const handleCloseAlert = (
    event?: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  useEffect(() => {
    const fetchInterviews = async () => {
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

          if (interview) {
            console.log("interview", interview);
            setRequireAuth(interview.AuthOnly);
            setCompletedMessage(interview.CompletedMessage);
            setCompletedTitle(interview.CompletedTitle);
            setWelcomeTitle(interview.WelcomeTitle);
            setWelcomeMessage(interview.WelcomeMessage);
            setInterviewName(interview.Title);
            setDescription(interview.Description);
            setPrompt(interview.Prompt);
            setQuestions(interview.Questions || []);
            setEmails(interview.Invitations.map((invite: any) => invite.Email));
            setInterviewUuid(interview.Uuid);
            setExistingInvitations(interview.Invitations || []);
            setExistingQuestions(interview.Questions || []);
            setStatusInterview(interview.Status);
            if(completedMessage || completedTitle){
              setCheckedCcustom(true)
            }
          }
        } catch (error) {
          console.error("Error fetching interviews:", error);
        }
      }
    };

    fetchInterviews();
  }, [interviewId, accessToken, endpoint]);

  const saveNewQuestion = () => {
    if (newQuestionText.trim()) {
      setQuestions((prevstate: any) => [
        ...prevstate,
        {
          Id:
            questions.reduce(
              (max, item) => (item.Id > max ? item.Id : max),
              0
            ) + 1,
          InterviewId: parseInt(interviewId || "0"),
          QuestionText: newQuestionText,
          QuestionOrder: prevstate.length + 1,
          IsRequired: isMandatory,
        },
      ]);
      setNewQuestionText("");
      setIsMandatory(false);
      setSelectedCard(100000001);
    }
  };

  const handleSaveEditedQuestion = (questionId: number) => {
    setQuestions((prevQuestions) =>
      prevQuestions.map((question) =>
        question.Id === questionId
          ? {
              ...question,
              QuestionText: editedQuestionText,
              IsRequired: isMandatory,
            }
          : question
      )
    );
    setEditQuestionId(null);
    setEditedQuestionText("");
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

  const saveAllQuestions = async () => {
  
    try {
      const existingQuestionIds = existingQuestions.map((q) => q.Id);

      for (const existingQuestion of existingQuestions) {
        if (!questions.some((q) => q.Id === existingQuestion.Id)) {
          await callAPI({
            accessToken,
            endpoint: `${endpoint}/question`,
            method: "DELETE",
            body: { Id: existingQuestion.Id },
          });
          console.log(`Deleted question with Id: ${existingQuestion.Id}`);
        }
      }

      if(interviewId){

      }
      else{
        
      }
      for (const question of questions) {
        const isExistingQuestion = existingQuestionIds.includes(question.Id);

        if(interviewId){
          const questionData: any = {
            InterviewId: interviewId,
            QuestionText: question.QuestionText,
            QuestionOrder: question.QuestionOrder,
            IsRequired: question.IsRequired,
          };
          if (isExistingQuestion) {
            questionData.Id = question.Id;
          }
          
        const options = {
          accessToken,
          endpoint: `${endpoint}/question`,
          method: "PUT",
          body: questionData,
        };
  
        const responseQuestion = await callAPI(options);
        }
        else{
          const questionData: any = {
            QuestionText: question.QuestionText,
            QuestionOrder: question.QuestionOrder,
            IsRequired: question.IsRequired,
          };
          if (isExistingQuestion) {
            questionData.Id = question.Id;
          }
          
        const options = {
          accessToken,
          endpoint: `${endpoint}/question`,
          method: "PUT",
          body: questionData,
        };
  
        const responseQuestion = await callAPI(options);

        }
      }
    } catch (error) {
      console.error("Error saving questions:", error);
    }
  };
 
  const saveInvitations = async () => {
    //if (viewOnly) return;
    console.log("emails", emails)
    try {
      const emailList = Array.from(
        new Set(
          emails.map((email) => email.trim()).filter((email) => email !== "")
        )
      );

      if (emailList.length === 0) {
        console.log("No emails provided, skipping invitations step.");
        return;
      }

      const existingEmails = existingInvitations.map(
        (invite: any) => invite.Email
      );
      console.log("emailList", emailList)
      for (const email of emailList) {
        if (!existingEmails.includes(email)) {

          if(interviewId){
            const invitationData = {
              InvitationStatus: "pending",
              InterviewId: interviewId,
              Email: email,
            };
            const options = {
              accessToken,
              endpoint: `${endpoint}/invitation`,
              method: "PUT",
              body: invitationData,
            };
  
            const response = await callAPI(options);
            const invitationCode = response.InvitationCode;
          console.log("Added new invitation:", response);
          console.log("requireAuth", requireAuth);
          if (requireAuth) {
            console.log("requireAuth", requireAuth);
            const link = `${window.location.origin}/${interviewUuid}`;

            const mailtoLink = `mailto:${email}?subject=Invitation%20to%20participate%20in%20a%20new%20Interview&body=Hello%20Dear%20User,%0A%0AYou%20have%20been%20invited%20to%20participate%20in%20an%20interview.%0A%0APlease%20use%20the%20following%20link%20to%20start:%0A%0A${link}%0A%0AThank%20you,%0AInterviewGPT%20Team`;
            console.log("mailtoLink", mailtoLink);

            window.location.href = mailtoLink;

            console.log("Generated invitation link:", link);
          } else {
            console.log("invitationCode", requireAuth);
            const link = `${window.location.origin}/${interviewUuid}?invitationCode=${invitationCode}`;

            const mailtoLink = `mailto:${email}?subject=Invitation%20to%20participate%20in%20a%20new%20Interview&body=Hello%20Dear%20User,%0A%0AYou%20have%20been%20invited%20to%20participate%20in%20an%20interview.%0A%0APlease%20use%20the%20following%20link%20to%20start:%0A%0A${link}%0A%0AThank%20you,%0AInterviewGPT%20Team`;
            console.log("mailtoLink", mailtoLink);

            window.location.href = mailtoLink;

            console.log("Generated invitation link:", link);
          }
          }
        else{
          const invitationData = {
            InvitationStatus: "pending",
            Email: email,
          };
          const options = {
            accessToken,
            endpoint: `${endpoint}/invitation`,
            method: "PUT",
            body: invitationData,
          };

          const response = await callAPI(options);
          console.log(response, response)
        }
          

          
          
        }
      }

      for (const existingInvite of existingInvitations) {
        if (!emailList.includes(existingInvite.Email)) {
          await callAPI({
            accessToken,
            endpoint: `${endpoint}/invitation`,
            method: "DELETE",
            body: { Id: existingInvite.Id },
          });
          console.log(`Deleted invitation with Id: ${existingInvite.Id}`);
        }
      }
    } catch (error) {
      console.error("Error saving invitations:", error);
    }
  };

  const handleSaveInterview = async () => {
    //if (viewOnly) return;
    const interviewData: any = {
      Uuid: interviewId,
      Title: interviewName,
      Description: description,
      Prompt: prompt,
      Model: "gpt-4o",
      Status: "active",
    };
    if (interviewUuid) {
      interviewData.Uuid = interviewUuid;
    }
    try {
      const options = {
        accessToken,
        endpoint: `${endpoint}/interview`,
        method: "PUT",
        body: interviewData,
      };
      console.log("accessToken", accessToken);
      if (accessToken) {
        const response = await callAPI(options);

        const interviewId = response.Id;
        const interviewUuid = response.Uuid;

        console.log("response", response);

        /*  await saveAllQuestions(interviewId); */

        await saveInvitations();

        navigate("/my-dashboard");
      }
    } catch (error) {
      console.error("Error saving interview:", error);
    }
  };

  // save in database
  const saveInterviewAnswersFunction = async (interviewData: any) => {
    console.log("interviewDatafucntion", interviewData)
    try {
      const options = {
        accessToken,
        endpoint: `${endpoint}/interview`,
        method: "PUT",
        body: interviewData,
      };

      if (accessToken) {
        const response = await callAPI(options);
        console.log("response", response);
        handleNext();
      }
    } catch (error) {
      console.error("Error saving interview:", error);
    }
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const saveAnswersByNext = () => {
    if (activeStep === 0) {
      console.log("interviewId", interviewId);
      if (interviewId !== null) {
        const interviewData: any = {
          Uuid: interviewUuid,
          Title: interviewName,
          Description: description,
          Prompt: prompt,
          Model: "gpt-4o",
          Status: "active",
        };
        saveInterviewAnswersFunction(interviewData);
      } else {
        handleNext();
      }
    }
    if (activeStep === 1) {
      if (interviewId !== null) {
        const interviewData: any = {
          Uuid: interviewUuid,
          WelcomeMessage: welcomeMessage,
          WelcomeTitle: welcomeTitle,
          CompletedMessage: completedMessage,
          CompletedTitle: completedTitle
        };
        console.log(interviewData);
        saveInterviewAnswersFunction(interviewData);
        saveAllQuestions()
      } else {
        handleNext();
      }
    }

    if (activeStep === steps.length - 1) {
      if (interviewId !== null && interviewUuid) {
       
        const interviewData: any = {
          Uuid: interviewUuid,
          status: statusInterview,
          AuthOnly: requireAuth
        };
        console.log('emailss', emails)
        console.log('existinginvitations', existingInvitations)
        saveInvitations();
        saveInterviewAnswersFunction(interviewData);
      } else {
        navigate("/my-dashboard")
        const interviewData: any = {
          Title: interviewName,
          Description: description,
          Prompt: prompt,
          Model: "gpt-4o",
          Status: "active",
          WelcomeMessage: welcomeMessage,
          WelcomeTitle: welcomeTitle,
          CompletedMessage: completedMessage,
          CompletedTitle: completedTitle,
          status: statusInterview,
          AuthOnly: requireAuth
        };
        saveAllQuestions()
       saveInvitations()
        console.log("interviewDatatotaldataaa", interviewData);
        saveInterviewAnswersFunction(interviewData);
      }
     

      //setActiveStep(0);
      //setOpenAlert(true);
      //setTimeout(() => {
      //  navigate("/my-dashboard");
      //}, 4000);
    }
 
  };

  const handleEditQuestion = (questionId: any) => {
    if (!viewOnly) {
      const questionToEdit = questions.find((q) => q.Id === questionId);
      if (questionToEdit) {
        setEditQuestionId(questionId);
        setEditedQuestionText(questionToEdit.QuestionText);
      }
    }
  };

  const handleCancelEdit = () => {
    if (!viewOnly) {
      setEditQuestionId(null);
      setEditedQuestionText("");
    }
  };

  const handleDeleteQuestion = (questionId: any) => {
    if (!viewOnly) {
      setQuestions(questions.filter((question) => question.Id !== questionId));
    }
  };

  /* const handleMoveQuestion = (questionId: any, action: string) => {
    if (!viewOnly) {
      setQuestions((prevQuestions) => {
        const index = prevQuestions.findIndex((q) => q.Id === questionId);

        if (index === -1) return prevQuestions;

        const newQuestions = [...prevQuestions];

        if (action === "up" && index > 0) {
          const temp = newQuestions[index - 1];
          newQuestions[index - 1] = newQuestions[index];
          newQuestions[index] = temp;
        } else if (action === "down" && index < newQuestions.length - 1) {
          const temp = newQuestions[index + 1];
          newQuestions[index + 1] = newQuestions[index];
          newQuestions[index] = temp;
        }

        return newQuestions.map((q, idx) => ({
          ...q,
          QuestionOrder: idx + 1,
        }));
      });
    }
  }; */

  const handleChangeSwitch = () => {
    
    setCheckedCcustom(!checkedCcustom);
  };

  const handleCopyInvitationLink = (
    invitationCode: string,
    interviewUuid: string
  ) => {
    const invitationLink = `${window.location.origin}/${interviewUuid}?invitationCode=${invitationCode}`;
    navigator.clipboard.writeText(invitationLink);
    console.log(`Copied to clipboard: ${invitationLink}`);
  };

  const handleGoBack = () => {
    navigate("/my-dashboard");
  };

  const handleEditMode = () => {
    navigate(`/create-edit-interview?interviewId=${interviewId}`);
  };

  //steps
  const isStepOptional = (step: number) => {
    return step === 1;
  };

  const isStepSkipped = (step: number) => {
    return skipped.has(step);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  //steps

  const handlePrompt = async () => {
    if (!prompt.trim()) {
      return; // No ejecutar si el prompt está vacío
    }

    setOpenDialog(true);
    setIsRefining(true);
    setRefinedPrompt("");

    const refinementPrompt = `Refina y mejora el siguiente prompt para que sea más claro y conciso, manteniendo la esencia y el objetivo del mismo: "${prompt}"`;

    try {
      await generateInterviewGPT(
        refinementPrompt,
        (response: string) => {
          setRefinedPrompt(response);
        },
        setIsRefining
      );
    } catch (error) {
      console.error("Error refinando el prompt:", error);
      setIsRefining(false);
    }
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleConfirmAction = () => {
    setPrompt(refinedPrompt); // Actualizar el prompt original con el refinado
    setOpenDialog(false);
    setRefinedPrompt("");
  };

  const RequireAuthentication = () => {
    setRequireAuth(!requireAuth);
  };

  const handleCopyInvitationLinkAuth = () => {
    const invitationLink = `${window.location.origin}/${interviewUuid}`;
    navigator.clipboard.writeText(invitationLink);
    console.log(`Copied to clipboard: ${invitationLink}`);
  };

  const IsMandatory = (questionId: number) => {
    //guardar la pregunta
  };

  const addQuestion = () => {
    console.log("questions with news", questions);
    setSelectedCard(
      questions.reduce((max, item) => (item.Id > max ? item.Id : max), 0) + 1
    );
    setQuestions(questions);
  };

  const handleRefineAgain = async () => {
    setIsRefining(true);
    setRefinedPrompt(""); // Limpiamos el prompt refinado anterior
    
    const refinementPrompt = `Refina y mejora el siguiente prompt para que sea más claro y conciso, manteniendo la esencia y el objetivo del mismo: "${prompt}"`;

    try {
      await generateInterviewGPT(
        refinementPrompt,
        (response: string) => {
          setRefinedPrompt(response); // Simplemente asignamos la nueva respuesta
        },
        setIsRefining
      );
    } catch (error) {
      console.error("Error refinando el prompt:", error);
      setIsRefining(false);
    }
  };

  return (
    <>
      <DrawerWrapper open={open} setOpen={setOpen} />
      <div style={{ width: open ? "80%" : "95%" }} className={styles.container}>
        <Stepper activeStep={activeStep} style={{ width: "80%" }}>
          {steps.map((label, index) => {
            const stepProps: { completed?: boolean } = {};
            const labelProps: {
              optional?: React.ReactNode;
            } = {};
            if (isStepOptional(index)) {
              /* labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              ); */
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>

        {activeStep === 0 && (
          <div className={styles.summary}>
            <div className={styles.createInterview}>
              <IconButton
                sx={{ position: "absolute", marginLeft: "-120px" }}
                onClick={handleGoBack}
              >
                <ArrowBackIcon />
              </IconButton>
              <h4 style={{ marginTop: "50px", marginBottom: "-20px" }}>
                General Description
              </h4>
              <TextField
                label={t("general.admin.interviewname")}
                variant="standard"
                fullWidth
                margin="normal"
                className={styles.textField}
                value={interviewName}
                onChange={(e) => setInterviewName(e.target.value)}
              />
              <TextField
                label={t("general.admin.description")}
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
              <Button
                onClick={handlePrompt}
                variant="text"
                startIcon={<AutoAwesomeIcon />}
                style={{
                  backgroundColor: "transparent",
                  color: "#77a1d3",
                  padding: "10px 14px",
                  margin: "14px 0px",
                  width: "160px",
                }}
              >
                {"Refine Prompt"}
              </Button>
              <TextField
                variant="standard"
                fullWidth
                margin="normal"
                multiline
                className={`${styles.textField} ${styles.AIModel}`}
                value={"GPT-4o"}
              />
            </div>
          </div>
        )}
        {activeStep === 1 && (
          <div className={styles.questions}>
            <div style={{ width: "40%" }}>
              {/*   <h4 style={{ marginTop: "50px", marginBottom: "-20px" }}>General Description</h4> */}
              <Typography variant="h6" className={styles.title}>
                {t("general.admin.questions")}
              </Typography>
              <p>Total: {questions.length} questions</p>
              <Box
                sx={{
                  width: "100%",
                  display: "grid",
                  gap: 2,
                }}
              >
                <Card key={100000000}>
                  <CardActionArea
                    onClick={() => setSelectedCard(100000000)}
                    data-active={selectedCard === 100000000 ? "" : undefined}
                    sx={{
                      height: "100%",
                      border: "1px solid #77a2d3",
                      "&[data-active]": {
                        backgroundColor: "action.selected",
                        "&:hover": {
                          backgroundColor: "action.selectedHover",
                        },
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        height: "100%",
                        width: "100%",
                        alignItems: "center",
                        gap: 2,
                        padding: "6px",
                      }}
                    >
                      {/* <LogoutIcon /> */} {/* Your icon */}
                      <div
                        style={{
                          display: "flex",
                          alignContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <LogoutIcon />
                        <div style={{ marginLeft: "6px" }}>
                          <Typography variant="body2" component="div">
                            {"Hello"}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {"Home Screen"}
                          </Typography>
                        </div>
                      </div>
                    </Box>
                  </CardActionArea>
                </Card>

                {questions.map((question, index) => (
                  <Card key={index}>
                    <CardActionArea
                      onClick={() => setSelectedCard(question.Id)}
                      data-active={
                        selectedCard === question.Id ? "" : undefined
                      }
                      sx={{
                        height: "100%",
                        border: "1px solid #77a2d3",
                        "&[data-active]": {
                          backgroundColor: "action.selected",

                          "&:hover": {
                            backgroundColor: "action.selectedHover",
                          },
                        },
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          height: "100%",
                          width: "100%",
                          alignItems: "center",
                          gap: 2,
                          padding: "6px",
                        }}
                      >
                        {/* <LogoutIcon /> */} {/* Your icon */}
                        <div
                          style={{
                            display: "flex",
                            alignContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <LogoutIcon />
                          <div style={{ marginLeft: "6px" }}>
                            <Typography variant="body2" component="div">
                              {question.QuestionText}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {"Audio response"}
                            </Typography>
                          </div>
                        </div>
                      </Box>
                    </CardActionArea>
                  </Card>
                ))}

                <div className={styles.column}>
                  <Box className={styles.questionContainer}>
                    <Button
                      variant="contained"
                      size="small"
                      style={{
                        width: "100%",
                        maxWidth: "250px",
                        minWidth: "100px",
                        borderRadius: "20px",
                      }}
                      onClick={addQuestion}
                    >
                      {t("general.admin.addQuestion")}
                    </Button>
                  </Box>
                </div>
                <Card key={100000002}>
                  <CardActionArea
                    onClick={() => setSelectedCard(100000002)}
                    data-active={selectedCard === 100000002 ? "" : undefined}
                    sx={{
                      height: "100%",
                      border: "1px solid #77a2d3",
                      "&[data-active]": {
                        backgroundColor: "action.selected",

                        "&:hover": {
                          backgroundColor: "action.selectedHover",
                        },
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        height: "100%",
                        width: "100%",
                        alignItems: "center",
                        gap: 2,
                        padding: "6px",
                      }}
                    >
                      {/* <LogoutIcon /> */} {/* Your icon */}
                      <div
                        style={{
                          display: "flex",
                          alignContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <LogoutIcon />
                        <div style={{ marginLeft: "6px" }}>
                          <Typography variant="body2" component="div">
                            {"Thank you!"}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {"Thank you screen"}
                          </Typography>
                        </div>
                      </div>
                    </Box>
                  </CardActionArea>
                </Card>
              </Box>
            </div>
            <div style={{ width: "60%", padding: "40px" }}>
              {selectedCard === 100000000 && (
                <div className={styles.createInterview}>
                  <h2>Welcome Screen</h2>
                  <TextField
                    label={"Title"}
                    variant="standard"
                    fullWidth
                    margin="normal"
                    className={styles.textField}
                    value={welcomeTitle}
                    onChange={(e) => setWelcomeTitle(e.target.value)}
                  />
                  <TextField
                    label={"Message"}
                    variant="standard"
                    fullWidth
                    margin="normal"
                    className={styles.textField}
                    value={welcomeMessage}
                    onChange={(e) => setWelcomeMessage(e.target.value)}
                  />
                </div>
              )}
              {questions.map(
                (question, index) =>
                  question.Id === selectedCard && (
                    <div className={styles.createInterview} key={question.Id}>
                      <h2>{"Question"}</h2>
                      <TextField
                        //id={`${question.Id}`}
                        label={"Question"}
                        variant="standard"
                        fullWidth
                        margin="normal"
                        className={styles.textField}
                        value={question.QuestionText}
                        onChange={(e) => {
                          // Update the QuestionText of the correct question based on its Id
                          const updatedQuestions = [...questions];
                          updatedQuestions[index] = {
                            ...updatedQuestions[index],
                            QuestionText: e.target.value,
                          };
                          setQuestions(updatedQuestions); // Assuming setQuestions updates the full array
                        }}
                      />
                      <FormGroup
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          marginTop: "40px",
                          justifyContent: "space-between",
                        }}
                      >
                        <div style={{ marginLeft: "6px" }}>
                          <Typography variant="body2" component="div">
                            {"Obligatory"}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {"Obligatory question"}
                          </Typography>
                        </div>
                        <Switch
                          onChange={(e) => {
                            // Update the mandatory state for the correct question based on its Id
                            const updatedQuestions = [...questions];
                            updatedQuestions[index] = {
                              ...updatedQuestions[index],
                              IsRequired: e.target.checked,
                            };
                            setQuestions(updatedQuestions);
                          }}
                          checked={question.IsRequired}
                        />
                      </FormGroup>
                    </div>
                  )
              )}
              {selectedCard ===
                questions.reduce(
                  (max, item) => (item.Id > max ? item.Id : max),
                  0
                ) +
                  1 && (
                <div className={styles.createInterview}>
                  <h2>Question</h2>
                  <TextField
                    label={"Question"}
                    variant="standard"
                    fullWidth
                    margin="normal"
                    className={styles.textField}
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                  />
                  <FormGroup
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      marginTop: "40px",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ marginLeft: "6px" }}>
                      <Typography variant="body2" component="div">
                        {"Obligatory"}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {"Obligatory question"}
                      </Typography>
                    </div>
                    <Switch
                      checked={isMandatory}
                      onChange={(e) => setIsMandatory(e.target.checked)}
                    />
                  </FormGroup>
                  <div
                    style={{
                      display: "flex",
                      padding: "9px",
                      justifyContent: "center",
                      marginTop: "24px",
                    }}
                  >
                    <Button
                      variant="outlined"
                      onClick={() => setSelectedCard(100000001)}
                    >
                      Cancel
                    </Button>
                    <Button variant="contained" onClick={saveNewQuestion}>
                      Save
                    </Button>
                  </div>
                </div>
              )}
              {selectedCard === 100000001 && <></>}
              {selectedCard === 100000002 && (
                <div className={styles.createInterview}>
                  <h2>Thank you Screen</h2>
                  <FormGroup
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      marginTop: "40px",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ marginLeft: "6px" }}>
                      <Typography variant="body2" component="div">
                        {"Custom message"}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {"Optional message"}
                      </Typography>
                    </div>

                    <Switch
                      checked={checkedCcustom}
                      onChange={handleChangeSwitch}
                    />
                    {checkedCcustom ? (
                      <>
                        <TextField
                          label={"Title"}
                          variant="standard"
                          fullWidth
                          margin="normal"
                          className={styles.textField}
                          value={completedTitle}
                          onChange={(e) => setCompletedTitle(e.target.value)}
                        />
                        <TextField
                          label={"Message"}
                          variant="standard"
                          fullWidth
                          margin="normal"
                          className={styles.textField}
                          value={completedMessage}
                          onChange={(e) => setCompletedMessage(e.target.value)}
                        />
                      </>
                    ) : (
                      ""
                    )}
                  </FormGroup>
                </div>
              )}
            </div>
          </div>
        )}
        {activeStep === 2 && (
          <div style={{ marginTop: "1.2rem", width: "60%", padding: "30px" }}>
            {/*   <h4 style={{ marginTop: "50px", marginBottom: "-20px" }}>General Description</h4> */}
            <Typography variant="h6" className={styles.title}>
              {"Invitations"}
            </Typography>
            <FormGroup
              style={{
                display: "flex",
                flexDirection: "row",
                marginTop: "40px",
                justifyContent: "space-between",
              }}
            >
              <div style={{ marginLeft: "6px" }}>
                <Typography variant="body2" component="div">
                  {"Require authentication"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {"Users require authentication to enter to the interview"}
                </Typography>
              </div>
              <Switch checked={requireAuth} onChange={RequireAuthentication} />
            </FormGroup>
            <FormControl variant="standard" sx={{ m: 1, width: "100%" }}>
              <InputLabel id="demo-simple-select-standard-label">
                Status
              </InputLabel>
              <Select
                labelId="demo-simple-select-standard-label"
                id="demo-simple-select-standard"
                value={statusInterview}
                onChange={handleChangeStatus}
                label="Status"
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={"active"}>active</MenuItem>
                <MenuItem value={"inactive"}>inactive</MenuItem>
              </Select>
            </FormControl>
            {/*   <h4 style={{ marginTop: "50px", marginBottom: "-20px" }}>General Description</h4> */}
            <Typography
              variant="h6"
              className={styles.title}
              sx={{ marginTop: "50px" }}
            >
              {"Send Invitations:"}
            </Typography>
            <div
              style={{
                marginTop: "32px",
              }}
              className={styles.stepContainer}
            >
              <div className={styles.column}>
                <Typography variant="h6" className={styles.title}>
                  {t("general.admin.invitationEmail")}
                </Typography>
                <Box className={styles.questionContainer}>
                  <Autocomplete
                    multiple
                    //disableClearable={viewOnly}

                    options={[]}
                    fullWidth
                    freeSolo
                    limitTags={3}
                    getOptionLabel={(option) => option}
                    value={emails}
                    onChange={(event: any, newValue: string[], reason) => {
                      setEmails(newValue);
                    }}
                    inputValue={emailInput}
                    onInputChange={(event, newInputValue) => {
                      setEmailInput(newInputValue);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setEmails([...emails, emailInput]);
                        setEmailInput("");
                      }
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder={t("general.admin.email")} //!viewOnly ? t("general.admin.email") : ""}
                      />
                    )}
                  />
                </Box>
              </div>
            </div>
            <br />
            {requireAuth ? (
              interviewId ? (
                <Box className={styles.questionContainer}>
                  <p>
                    {window.location.origin}/{interviewUuid}
                  </p>
                  <Tooltip title="Copy invitation link">
                    <IconButton
                      onClick={() => handleCopyInvitationLinkAuth()}
                      size="small"
                    >
                      <ContentCopyIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              ) : null
            ) : interviewId ? (
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <TableCell>Email</TableCell>
                      <TableCell align="right">
                        {" "}
                        {t("general.admin.status")}
                      </TableCell>
                      <TableCell align="right">Link</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {existingInvitations.map((invitation, index) => (
                      <TableRow
                        key={index}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell component="th" scope="row">
                          {invitation.Email}
                        </TableCell>
                        <TableCell align="right">
                          {invitation.InvitationStatus}
                        </TableCell>
                        <TableCell align="right">
                          <Tooltip title="Copy invitation link">
                            <IconButton
                              onClick={() =>
                                handleCopyInvitationLink(
                                  invitation.InvitationCode,
                                  interviewUuid || ""
                                )
                              }
                              size="small"
                            >
                              <ContentCopyIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : null}
            <br />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                justifyContent: "center",
                marginBottom: "30px",
              }}
            ></div>

          
          </div>
        )}
        {activeStep === steps.length ? (
          <React.Fragment>
            
          </React.Fragment>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "row", pt: 1 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
              variant="contained"
              style={{ display: "flex", padding: "10px 50px" }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />
            {isStepOptional(activeStep) && (
              <Button
                color="inherit"
                onClick={handleSkip}
                sx={{ mr: 1 }}
                style={{
                  backgroundColor: "transparent",
                  color: "#27496b",
                  display: "flex",
                  padding: "10px",
                }}
              >
                Skip
              </Button>
            )}
            <Button
              onClick={saveAnswersByNext}
              variant="contained"
              style={{ display: "flex", padding: "10px 50px" }}
            >
              {activeStep === steps.length - 1 ? "Save & Finish" : "Next"}
            </Button>
          </Box>
        )}
      </div>
      <Snackbar
        open={openAlert}
        autoHideDuration={6000}
        onClose={handleCloseAlert}
      >
        <Alert
          onClose={handleCloseAlert}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Your interview was saved successfully!
        </Alert>
      </Snackbar>
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <IconButton
          aria-label="close"
          onClick={handleCloseDialog}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseOutlinedIcon />
        </IconButton>
        <DialogTitle id="alert-dialog-title" textAlign="center">
          {"Refine prompt with AI"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {isRefining ? (
              <CircularProgress size={24} />
            ) : (
              refinedPrompt || "No refined prompt generated yet"
            )}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleRefineAgain}
            color="secondary"
            variant="outlined"
            disabled={isRefining}
          >
            {"Refine again"}
          </Button>
          <Button
            onClick={handleConfirmAction}
            color="primary"
            variant="contained"
            autoFocus
            disabled={isRefining || !refinedPrompt}
          >
            {"Use prompt"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default CreateInterview;
