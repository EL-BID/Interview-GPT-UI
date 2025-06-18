import React from "react";
import "./BannerMain.scss";
import { useNavigate } from "react-router-dom";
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
import admindefault from "../../assets/portada/admin.png";
import userdefault from "../../assets/portada/user.png";
import createInterviewImage from "../../assets/portada/admin.png";
import promptConfigImage from "../../assets/portada/general.png";
import questionsImage from "../../assets/portada/question.png";
import invitationsImage from "../../assets/portada/invitations.png";
import resultsImage from "../../assets/portada/result.png";
import summaryinterview from "../../assets/portada/summary.png";
import chatinterview from "../../assets/portada/chat.png";
import downloadexcel from "../../assets/portada/excel.png";
import resultai from "../../assets/portada/resultai.png";
import voice from "../../assets/portada/voice.png";
import { Home } from "@mui/icons-material";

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
    id: "panel5a",
    title: "Dashboard Overview",
    description: `
The administrator can access a dashboard with key interview metadata such as interview dates, number of participants, and status of each session.
    `.trim(),
    image: resultsImage,
  },
  {
    id: "panel5b",
    title: "AI Analysis",
    description: `
This section provides AI-generated insights based on the configured prompt.
    `.trim(),
    image: summaryinterview,
  },
  {
    id: "panel5c",
    title: "Live Chat",
    description: `
Administrators can view a real-time feed of incoming responses in a chat-style format.
    `.trim(),
    image: chatinterview,
  },

  {
    id: "panel6",
    title: "Download the responses",
    description: `
    This section allows the administrator to download a spreadsheet with all collected responses.`.trim(),
    image: downloadexcel,
  },
];

const panels_user = [
  {
    id: "panel1",
    title: "Interactive Chat",
    description: `
Users can engage in a dynamic chat experience, where the system asks initial and follow-up questions in a conversational  or sequential format.`.trim(),
    image: userdefault,
  },
  {
    id: "panel2",
    title: "Follow-Up Questions",
    description: `
The AI will generate follow-up questions to ensure responses are relevant and aligned with the intent of the original question.`.trim(),
    image: userdefault,
  },
  {
    id: "panel4",
    title: "Voice Input Support",
    description: `
Users can respond to questions either by speaking or typing, supporting both chat and sequential interview formats.`.trim(),
    image: voice,
  },
  {
    id: "panel3",
    title: "Final Result Review",
    description: `
At the end of the interview, users will receive a summarized result or analysis generated based on their responses and the prompt configured by the administrator. They will have the opportunity to review, edit, and refine the result before submitting it.`.trim(),
    image: resultai,
  },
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
    panels.find((p) => p.id === expanded)?.image ||
    (typePanel === "admin" ? admindefault : userdefault);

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
          style={{ flex: 1, marginRight: 50 }}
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

        <div
          style={{
            display: "flex",
            alignContent: "start",
            justifyContent: "start",
          }}
        >
          <img
            src={currentImage}
            alt="Feature illustration"
            style={{
              width: "550px",
              borderRadius: 8,
              aspectRatio: "1",
              objectFit: "contain",
              marginTop: "-70px",
            }}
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
  const navigate = useNavigate();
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
              onClick={() => navigate("/login")}
              style={{ background: "#356a89", margin: "0px", height: "50px" }}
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
              <Tab label="Features" {...a11yProps(1)} />
              <Tab label="Developed by" {...a11yProps(2)} />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
           
            <p>
              <h2>Interview GPT</h2> Is a web application built with{" "}
              <strong>React</strong> and <strong>TypeScript</strong>, designed
              to facilitate the collection of qualitative data through
              conversational experiences.
            </p>

            <p>It offers two interaction modes:</p>
            <ul>
              <li>
                <strong>Chat Mode</strong>: All questions and responses appear
                in a continuous conversational thread.
              </li>
              <li>
                <strong>Sequential Mode</strong>: Each question is shown one at
                a time, helping the interviewee stay focused on a single item.
              </li>
            </ul>

            <p>
              The platform follows a <strong>mobile-first</strong> design
              approach, ensuring a smooth experience on any device. Users can:
            </p>
            <ul>
              <li>Respond using text or voice (microphone-enabled).</li>
              <li>
                Receive a final analysis generated based on their responses,
                configured by the administrator.
              </li>
            </ul>

            <p>
              Additionally, administrators have access to a powerful dashboard
              that includes:
            </p>
            <ul>
              <li>Interview results.</li>
              <li>
                Charts showing completion progress (filled vs. created
                interviews).
              </li>
              <li>A live chat tool for deeper analysis and follow-up.</li>
            </ul>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <FunctionalitiesIGPT panels={panels_admin} typePanel={"admin"} />
            <FunctionalitiesIGPT panels={panels_user} typePanel={"user"} />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
  <div className="version-info">
    <h3>About This Release</h3>
    <ul>
      <li><strong>Version:</strong> 1.0</li>
      <li><strong>Released:</strong> June 18, 2025</li>
      
      <li>
        <strong>TechLab Portal:</strong>{" "}
        <a
          href="https://idbg.sharepoint.com/sites/tech_lab#/"
          target="_blank"
          rel="noopener noreferrer"
        >
          idbg.sharepoint.com/sites/tech_lab
        </a>
      </li>
      <li><strong>Support:</strong> <a href="mailto:support@iadb.org">techlab@iadb.org</a></li>
      <li><strong>Tech Stack:</strong> React 18, TypeScript, MUI v5, Azure AD</li>
    </ul>
  </div>
</CustomTabPanel>
        </Box>
      </section>
      <footer className="footer-main">
        <div className="footer-content">© TechLab. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default BannerMain;
