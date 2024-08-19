import { Box, Button } from '@mui/material';
import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./Home.module.scss";
import AnimationComponent from "../../components/AnimationComponent/AnimationComponent";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { callAPI } from "../../services/interview.service";

function Home() {
  const navigate = useNavigate();
  const uuid = useSelector((state: RootState) => state.uuidData.uuid);
  const [searchParams] = useSearchParams();
  const invitationCode = searchParams.get("invitationCode");

  const startInterview = () => {
    navigate(`/${uuid}/introduction?invitationCode=${invitationCode}`);
  };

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