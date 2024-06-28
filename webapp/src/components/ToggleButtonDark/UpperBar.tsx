import { AppBar, Divider, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, SwipeableDrawer, Toolbar, Typography, styled } from '@mui/material'
import React, { useState } from 'react'
import ToggleButtonDark from './ToggleButtonDark'
import MenuIcon from '@mui/icons-material/Menu';
import { IUpperBar } from '../../models/IUpperBar';
import { theme } from '../../theme';

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

function UpperBar(props: IUpperBar) {

    const { darkMode, setDarkMode } = props
    const [openDrawer, setOpenDrawer] = useState(false)

    //llamar a redux con las preguntas




    const drawerWidth = 240;


    const handleDarkMode = () => {
        setDarkMode(!darkMode)

    }


    const handleDrawerOpen = () => {
        setOpenDrawer(true)
    }

    const handleDrawerClose = () => {
        setOpenDrawer(false)
    }


    const DrawerHeader = styled('div')(() => ({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
    }))



    return (
        <AppBar position="static">
            <Toolbar>

                <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                    onClick={handleDrawerOpen}
                >
                    <MenuIcon />
                </IconButton>
                <Drawer
                    sx={{
                        width: drawerWidth,
                        flexShrink: 0,
                        '& .MuiDrawer-paper': {
                            width: drawerWidth,
                            boxSizing: 'border-box',
                        },
                    }}
                    variant="persistent"
                    anchor="left"
                    open={openDrawer}
                >
                    <DrawerHeader>
                        <IconButton onClick={handleDrawerClose}>
                            {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                        </IconButton>
                    </DrawerHeader>
                    <Divider />
                    <List>
                        {['Pregunta 1', 'Pregunta 2'].map((text, index) => (
                            <ListItem key={text} disablePadding>
                                <ListItemButton>

                                    <ListItemText primary={text} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                    <Divider />

                </Drawer>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    Interview GPT
                </Typography>
                <ToggleButtonDark darkMode={darkMode} handleThemeChange={handleDarkMode} />
            </Toolbar>
        </AppBar>
    )
}

export default UpperBar