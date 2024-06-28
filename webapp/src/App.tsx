import React, { useState } from 'react';

import './App.css';
import {  ThemeProvider} from "@mui/material/styles";
import {darkTheme, lightTheme} from './theme';
import AppRoutes from './routes/AppRoutes';
import {  Container, CssBaseline } from '@mui/material';

import UpperBar from './components/ToggleButtonDark/UpperBar';


function App() {
  const [darkMode, setDarkMode] = useState(false)


  return (
    <ThemeProvider theme={darkMode ? darkTheme: lightTheme }>
      <CssBaseline/>
      <UpperBar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Container>
      <AppRoutes></AppRoutes>
      </Container>
    </ThemeProvider>
  );
}

export default App;
