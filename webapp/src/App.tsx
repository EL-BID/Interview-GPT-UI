import React, { useState } from 'react';

import "./App.css";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./theme";
import AppRoutes from "./routes/AppRoutes";
import { Container, CssBaseline, IconButton, Select, SelectChangeEvent } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslation } from 'react-i18next';

function App() {
  const { i18n } = useTranslation();
  
  const [darkMode, setDarkMode] = useState(false);
  const [hideQuestions, setHideQuestions] = useState(false);
  const [languageSelect, setLanguageSelect] = useState<string | null>(
    i18n.language
  );

  const MainContent = styled("div")({
    position: "relative",
    zIndex: 1, // Ensures the content is above the app bars
  });




  const handleChangeLanguage = (event: SelectChangeEvent<string>) => {
    const language = event.target.value;
    i18n.changeLanguage(language);
    localStorage.setItem("lng", language);
    setLanguageSelect(language);
  };

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <IconButton
            size="large"
            edge="end"
            aria-label="account of current user"
            aria-haspopup="true"
            color="inherit"
            sx={{  "position": "fixed", "right": "120px", "top": "-10px", "z-index": 100000 }}
            onClick={() => handleChangeLanguage}
          >
            <Select
              native
              defaultValue={i18n.language || "es"}
              onChange={handleChangeLanguage}
              sx={{
                boxShadow: "none",
                ".MuiOutlinedInput-notchedOutline": { border: 1 },
                color: "#fff",
              }}
            >
              <option style={{ color: "black" }} value="en">
                English
              </option>
              <option style={{ color: "black" }} value="es">
                Español
              </option>
            </Select>
          </IconButton> 
      <MainContent>
        <AppRoutes
          hideQuestions={hideQuestions}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        ></AppRoutes>
      </MainContent>
    </ThemeProvider>
  );
}

export default App;
