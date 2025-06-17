import React from "react";
import "./BannerMain.scss";
import portadabg from "../../assets/main_portada.png";
import {
  Accordion,
  AccordionActions,
  AccordionDetails,
  AccordionSummary,
  Button,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import Box from "@mui/material/Box";
import AnimationComponent from "../AnimationComponent/AnimationComponent";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import defaultImage from "../../assets/main_portada.png";
import createInterviewImage from "../../assets/main_portada.png";
import promptConfigImage from "../../assets/main_portada.png";
import questionsImage from "../../assets/main_portada.png";
import invitationsImage from "../../assets/main_portada.png";
import resultsImage from "../../assets/main_portada.png";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const panels_admin = [
  {
    id: "panel1",
    title: "Interview Creation",
    description: `
The administrator creates a new interview by specifying its title, detailed description, and status (e.g. active or draft). They choose whether participants must authenticate and select the interaction mode—either a chat or a structured, sequential question flow.
    `.trim(),
    image: createInterviewImage,
  },
  {
    id: "panel2",
    title: "Prompt Configuration",
    description: `
During interview setup, the administrator defines an AI prompt that will drive downstream analysis. This prompt can request sentiment scoring, an executive summary, bullet-point takeaways, or any other tailored output. The system will apply this prompt both per-participant and across the entire set of responses.
    `.trim(),
    image: promptConfigImage,
  },
  {
    id: "panel3",
    title: "Question Management",
    description: `
The administrator authors every question in the interview, beginning with a custom welcome message to orient participants and ending with a closing note to thank them and explain data use. 
For each core question, they provide contextual hints so that in chat mode the AI can generate intelligent follow-ups aligned to the original intent. 
In sequential mode, questions are presented one at a time in a predefined order. After each response, the user receives feedback to ensure their answer aligns with the intent of the question.
    `.trim(),
    image: questionsImage,
  },
  {
    id: "panel4",
    title: "Invitation Dispatch",
    description: `
Once the interview’s questions and prompts are set, the administrator enters participant email addresses and triggers automatic invitation emails. Each invite contains a unique access link; the administrator can monitor delivery or copy direct URLs for manual distribution.
    `.trim(),
    image: invitationsImage,
  },
  {
    id: "panel5",
    title: "Results Dashboard",
    description: `
After responses start coming in, the administrator visits a three-pane dashboard:
1. Overview – key metadata (date, participant count, status)
2. AI Analysis – consolidated insights produced by the configured prompts (e.g. sentiment trends, executive summaries)
3. Live Feed – a real-time chat-style stream of incoming answers.
From here, they can filter, sort, export to CSV/Excel, or drill into individual transcripts.
    `.trim(),
    image: resultsImage,
  },

  {
    id: "panel6",
    title: "Download the responses",
    description: `
    This section allows the administrator to download a spreadsheet with all collected responses.`.trim(),
    image: invitationsImage,
  },
];

const panels_user = [
  {
    id: "panel1",
    title: "Interactive Chat",
    description: `
Users can engage in a dynamic chat experience, where the system asks initial and follow-up questions in a conversational  or sequential format.`.trim(),
    image: createInterviewImage,
  },
  {
    id: "panel2",
    title: "Follow-Up Questions",
    description: `
The AI will generate follow-up questions to ensure responses are relevant and aligned with the intent of the original question.`.trim(),
    image: promptConfigImage,
  },
  {
    id: "panel4",
    title: "Voice Input Support",
    description: `
Users can respond to questions either by speaking or typing, supporting both chat and sequential interview formats.`.trim(),
    image: invitationsImage,
  },
  {
    id: "panel3",
    title: "Final Result Review",
    description: `
At the end of the interview, users will receive a summarized result or analysis generated based on their responses and the prompt configured by the administrator. They will have the opportunity to review, edit, and refine the result before submitting it.`.trim(),
    image: questionsImage,
  }
];

interface Panel {
  id: string;
  image: string;
  title: string;
  description: string;
}

interface FunctionalitiesIGPTProps {
  panels: Panel[];
  typePanel: string;
}

function FunctionalitiesIGPT({ panels, typePanel }: FunctionalitiesIGPTProps) {
  const [expanded, setExpanded] = React.useState<string | false>(false);

  const handleChange =
    (panelId: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panelId : false);
    };

  const currentImage =
    panels.find((p) => p.id === expanded)?.image || defaultImage;

  return (
    <div className="content_functionality">
      {typePanel === "admin" ? (
        <h2>Administrator Features</h2>
      ) : (
        <h2>User Features</h2>
      )}

      <div
        className="content_functionality__body"
        style={{ display: "flex", alignItems: "flex-start" }}
      >
        <div
          className="content_functionality__list"
          style={{ flex: 1, marginRight: 24 }}
        >
          {panels.map(({ id, title, description }) => (
            <Accordion
              key={id}
              expanded={expanded === id}
              onChange={handleChange(id)}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`${id}-content`}
                id={`${id}-header`}
              >
                <Typography>{title}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography
                  component="div"
                  style={{ whiteSpace: "pre-line", lineHeight: 1.6 }}
                >
                  {description}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>

        <div className="content_functionality__image" style={{ width: 400 }}>
          <img
            src={currentImage}
            alt="Feature illustration"
            style={{ width: "100%", borderRadius: 8 }}
          />
        </div>
      </div>
    </div>
  );
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const BannerMain: React.FC = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div>
      <section className="banner-main">
        <div className="banner-main__content">
          <h1 className="banner-main__title">Interview GPT</h1>
          <p className="banner-main__subtitle">
            Generates results from qualitative information collected through
            interviews.
          </p>
          <div className="banner-main__buttons">
            <Button
              style={{ background: "#14989e", margin: "0px", height: "50px" }}
            >
              Sign in
            </Button>
          </div>
        </div>
        <div className="banner-main__image" style={{ zIndex: "200" }}>
          <img
            src={portadabg}
            alt="Inteviewgpt-image"
            style={{ width: "100%" }}
          />
        </div>
      </section>
      <section className="banner_content">
        <Box>
          <Box sx={{ borderBottom: 1, borderColor: "divider", px: 2 }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="Tabs example"
              textColor="primary"
              indicatorColor="primary"
              variant="scrollable"
            >
              <Tab label="Overview" {...a11yProps(0)} />
              <Tab label="Item Two" {...a11yProps(1)} />
              <Tab label="Item Three" {...a11yProps(2)} />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <FunctionalitiesIGPT panels={panels_admin} typePanel={"admin"} />
            <FunctionalitiesIGPT panels={panels_user} typePanel={"user"} />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            Content for Item Two
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            Content for Item Three
          </CustomTabPanel>
        </Box>
      </section>
    </div>
  );
};

export default BannerMain;
