import React from 'react';
import logo from './logo.svg';
import './App.css';
import { createTheme, ThemeProvider, styled } from "@mui/material/styles";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Interview from './components/Interview/Interview';
import theme from './theme';
import AppRoutes from './routes/AppRoutes';

function App() {

  

  return (
    <ThemeProvider theme={theme}>
      <AppRoutes></AppRoutes>
    </ThemeProvider>
  );
}

export default App;
