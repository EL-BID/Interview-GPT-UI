import { Box, Button } from '@mui/material';
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Home.module.scss";
import AnimationComponent from "../../components/AnimationComponent/AnimationComponent";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { callAPI } from "../../services/interview.service";
import { useAuthToken } from "../../hooks/useAuthToken";

function Home() {
  const navigate = useNavigate();
  const uuid = useSelector((state: RootState) => state.uuidData.uuid);
  const accessToken = useAuthToken();

  const startInterview = () => {
    navigate(`/${uuid}/introduction`);
  };

  useEffect(() => {
    const fetchInterviewData = async () => {
      if (accessToken) {
        try {
          const options = {
            endpoint: `https://fa-np-tl-interviewai.azurewebsites.net/api/interview?Uuid=705022aa-0120-4a64-be20-3d2f67d83f92`,
            accessToken,
            method: "GET",
          };
          const response = await callAPI(options);
          console.log("response", response);
        } catch (error) {
          console.error("Error fetching data from API:", error);
        }
      }
    };
    fetchInterviewData();
  }, [accessToken]);

  const style = "right";
  return (
    <div className={styles.container}>
      <div className={styles.container_center}>
        <div className={styles.textWithBlur}>
          <h1>Welcome</h1>
          <p>
            This questionnaire plays a strategic rol in accurate process to
            gather data on real time
          </p>
        </div>
        <Box
          sx={{
            paddingTop: "12px",
            display: "flex",
            flexDirection: "row",
          }}
        >
          <Button variant="contained" color="primary" onClick={startInterview}>
            Click to begin
          </Button>
        </Box>
      </div>
      <AnimationComponent></AnimationComponent>
    </div>
  );
}

export default Home