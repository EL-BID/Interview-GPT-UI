import React from 'react'
import { Switch, FormControlLabel, Box, Tooltip, IconButton } from '@mui/material';
import { IToggleDark } from '../../models/IToggleDark';
import { Brightness7, Brightness4 } from '@mui/icons-material';



function ToggleButtonDark(props: IToggleDark) {

  const { darkMode, handleThemeChange } = props;

  return (
    <Tooltip title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}>
      <IconButton onClick={handleThemeChange} color='inherit' edge="end">
        {darkMode ? <Brightness4/> : <Brightness7/>}
      </IconButton>

    </Tooltip>

  )
}



export default ToggleButtonDark