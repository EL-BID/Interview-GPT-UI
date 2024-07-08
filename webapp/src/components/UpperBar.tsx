import { AppBar, Divider, Drawer, Icon, IconButton, Link, List, ListItem, ListItemButton, ListItemIcon, ListItemText, SwipeableDrawer, Toolbar, Typography, styled } from '@mui/material'
import React, { useEffect, useState } from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import { theme } from '../theme';
import { useDispatch, useSelector } from 'react-redux';

import { useNavigate } from 'react-router-dom';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { AppDispatch, RootState } from '../store/store';
import { fetchQuestions } from '../store/slices/questionsSlice';
import { IUpperBar } from '../models/IUpperBar';
import ToggleButtonDark from './ToggleButtonDark';

function UpperBar(props: IUpperBar) {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const questions = useSelector((state: RootState) => state.questionnaire.questions);
    const status = useSelector((state: RootState) => state.questionnaire.status);

    const { darkMode, setDarkMode, hideQuestions } = props
    const [openDrawer, setOpenDrawer] = useState(false)

    //llamar a redux con las preguntas
    useEffect(() => {
        if (status == 'idle') {
            dispatch(fetchQuestions())
        }
    }, [status, dispatch])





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

    const goQuestion =(id:number)=>{
        navigate(`/questions/${id}`);
    }

    return (
        <><AppBar position="sticky">
            <Toolbar>

                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={handleDrawerOpen}
                    sx={{ marginRight: '20px' }}
                >
                    <MenuIcon />
                </IconButton>
                <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
                    <a href='/' style={{ textDecoration: 'none', color: 'inherit' }} >
                        Interview GPT
                    </a>
                </Typography>
                <ToggleButtonDark darkMode={darkMode} handleThemeChange={handleDarkMode} />

            </Toolbar>
        </AppBar>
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
                {status === "succeeded" && hideQuestions === false ?
                    <List>
                        {questions.map((question, index) => (
                            <ListItem key={question.id} disablePadding>
                                <ListItemButton onClick={() => goQuestion(question.id)}>
                                    <ListItemText primary={question.text} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List> : null
                }

                <Divider />

            </Drawer></>



    )
}

export default UpperBar