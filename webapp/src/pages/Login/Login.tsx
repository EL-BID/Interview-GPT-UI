import React from 'react'
import styles from "./Login.module.scss";
import { Box, Button } from '@mui/material';
import AnimationComponent from '../../components/AnimationComponent/AnimationComponent';
import { useNavigate } from 'react-router-dom';


function Login() {
    const navigate = useNavigate();
    
    const authentication =()=> {
        //connect with JDs api
        navigate(`/my-dashboard`);
    }


    return (
        <div className={styles.container}>
            <div className={styles.container_center}>
                <div className={styles.textWithBlur}>
                    <h1>Welcome</h1>
                    <p>This questionnaire plays a strategic rol in accurate process to gather data on real time</p>
                </div>
                <Box
                    sx={{
                        paddingTop: '12px',
                        display: 'flex',
                        flexDirection: 'row'


                    }}>
                    
                    <Button variant="contained" color="primary" onClick={authentication}>
                        Authenticate
                    </Button>
                </Box>
            </div>
            <AnimationComponent></AnimationComponent>
        </div>
    )
}

export default Login