import { Box, Button } from '@mui/material';
import React from 'react'
import { useNavigate } from 'react-router-dom';
import styles from "./Home.module.scss";

function Home() {

  const navigate = useNavigate();

  const startInterview = () => {
    navigate('/introduction');
  };

  return (
    <div className={styles.container}>
      <div className={styles.container_center}>
        <h1>Welcome</h1>
        <p>This questionnaire plays a strategic rol in accurate process to gather data on real time</p>
        <Box
          sx={{
            paddingTop: '12px',
            display: 'flex',
            flexDirection: 'row'
            

          }}>
        <Button variant="contained" color="primary" onClick={startInterview}>
          Click to begin
        </Button>
        </Box>
      </div>
    </div>
  )
}

export default Home