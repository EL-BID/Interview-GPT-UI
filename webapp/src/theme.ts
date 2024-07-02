import { createTheme, ThemeProvider, styled } from "@mui/material/styles";

export const theme = createTheme({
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




export const lightTheme = createTheme({

    palette: {
        mode: 'light'
    },
    breakpoints: {
        values: {
            xs: 0,
            sm: 600,
            md: 960,
            lg: 1280,
            xl: 1920,
        },
    },

    components: {
        MuiAppBar: {
            styleOverrides: {
                root: {
                    background: 'linear-gradient(to right, #77A1D3 0%, #79CBCA  51%, #77A1D3  100%)', // Use the custom gradient background defined in palette
                },
            }
        },
        MuiButton: {
            styleOverrides: {
                outlined: {
                    backgroundImage: 'transparent',
                    margin: '10px',
                    textAlign: 'center',
                    transition: '0.5s',
                    backgroundSize: '200% auto',
                    color: '#6e7583',
                    borderRadius: '10px',
                    display: 'block',
                    border: 'none',
                    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                    '&:hover': {
                        border: 'none',
                        color: '#6e7583',
                        textDecoration: 'none',
                    },
                    [theme.breakpoints.up('sm')]: {

                        padding: '15px 45px', // Larger size for desktop
                    },
                    [theme.breakpoints.down('xs')]: {

                        padding: '15px 20px',  // Smaller size for mobile
                    },
                },
                contained: {
                    backgroundImage: 'linear-gradient(to right, #77A1D3 0%, #79CBCA  51%, #77A1D3  100%)',
                    margin: '10px',
                    textAlign: 'center',
                    transition: '0.5s',
                    backgroundSize: '200% auto',
                    color: 'white',
                    borderRadius: '10px',
                    display: 'block',
                    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                    '&:hover': {
                        backgroundPosition: 'right center', /* change the direction of the change here */
                        color: '#fff',
                        textDecoration: 'none',
                    },
                    [theme.breakpoints.up('sm')]: {

                        padding: '15px 45px', // Larger size for desktop
                    },
                    [theme.breakpoints.down('xs')]: {

                        padding: '15px 20px',  // Smaller size for mobile
                    },
                },
            },
        },
    },
})


export const darkTheme = createTheme({
    palette: {
        mode: 'dark'
    },
    components: {
        MuiButton: {
            styleOverrides: {
                outlined: {
                    backgroundImage: 'transparent',
                    margin: '10px',
                    textAlign: 'center',
                    transition: '0.5s',
                    backgroundSize: '200% auto',
                    color: '#6e7583',
                    borderRadius: '10px',
                    display: 'block',
                    border: 'none',
                    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                    '&:hover': {
                        border: 'none',
                        color: '#6e7583',
                        textDecoration: 'none',
                    },
                    [theme.breakpoints.up('sm')]: {

                        padding: '15px 45px', // Larger size for desktop
                    },
                    [theme.breakpoints.down('xs')]: {

                        padding: '15px 20px',  // Smaller size for mobile
                    },
                },
                contained: {
                    backgroundImage: 'linear-gradient(to right, #77A1D3 0%, #79CBCA  51%, #77A1D3  100%)',
                    margin: '10px',
                    textAlign: 'center',
                    transition: '0.5s',
                    backgroundSize: '200% auto',
                    color: 'white',
                    borderRadius: '10px',
                    display: 'block',
                    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                    '&:hover': {
                        backgroundPosition: 'right center', /* change the direction of the change here */
                        color: '#fff',
                        textDecoration: 'none',
                    },
                    [theme.breakpoints.up('sm')]: {

                        padding: '15px 45px', // Larger size for desktop
                    },
                    [theme.breakpoints.down('xs')]: {

                        padding: '15px 20px',  // Smaller size for mobile
                    },
                },
            },
        },
    },
})