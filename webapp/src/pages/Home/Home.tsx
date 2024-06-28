import { Button } from '@mui/material';
import React from 'react'
import { useNavigate } from 'react-router-dom';

function Home() {

  const navigate = useNavigate();

  const startSurvey = () => {
    navigate('/questions/1');
  };

  return (
    <div>
    <h1>Welcome to the Survey</h1>
    <Button variant="contained" color="primary" onClick={startSurvey}>
      Start Survey
    </Button>
  </div>
  )
}

export default Home