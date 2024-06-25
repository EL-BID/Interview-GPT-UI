import React from 'react';
import logo from './logo.svg';
import './App.css';
import { createTheme, ThemeProvider, styled } from "@mui/material/styles";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Interview from './components/Interview/Interview';

function App() {

  const theme = createTheme({
    palette: {
      primary: {
        main: '#1976d2', // Principal color
      },
      secondary: {
        main: '#dc004e', // Secondary color
      },
      error: {
        main: '#f44336', // Error color
      },
      background: {
        default: '#f4f6f8', // Brackground color
      },
    },
    typography: {
      fontFamily: 'Roboto, Arial, sans-serif',
      h1: {
        fontSize: '2rem',
        fontWeight: 500,
      },
      h2: {
        fontSize: '1.75rem',
        fontWeight: 500,
      },
      h3: {
        fontSize: '1.5rem',
        fontWeight: 500,
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.5,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none', // Evitar que los botones estén en mayúsculas
          },
        },
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
    <Router>
      <Interview></Interview>
    </Router>
    </ThemeProvider>
  );
}

export default App;
