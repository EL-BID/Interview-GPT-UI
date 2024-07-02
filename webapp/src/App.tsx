import React, { useState } from 'react';

import './App.css';
import {  ThemeProvider} from "@mui/material/styles";
import {darkTheme, lightTheme} from './theme';
import AppRoutes from './routes/AppRoutes';
import {  Container, CssBaseline } from '@mui/material';

import UpperBar from './components/UpperBar';
import BottomBar from './components/BottomBar';


function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [hideQuestions, setHideQuestions] = useState(false)


  return (
    <ThemeProvider theme={darkMode ? darkTheme: lightTheme }>
      <CssBaseline/>
      <UpperBar hideQuestions={hideQuestions} darkMode={darkMode} setDarkMode={setDarkMode} />
      <Container>
      <AppRoutes></AppRoutes>
      </Container>
      <BottomBar/>
    </ThemeProvider>
  );
}

export default App;
