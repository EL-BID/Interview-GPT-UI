import { Box, FormControl, TextField } from '@mui/material'
import React, { useState } from 'react'
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import KeyboardVoiceOutlinedIcon from '@mui/icons-material/KeyboardVoiceOutlined';
import styles from "./ChatInterview.module.scss";

function ChatInterview() {

    const [textChat, setTextChat] = useState<string>('');
    const [inputUser, setInputUser] = useState<string>('');

    const inputProps = {
        height: "100%",
    };
    return (
        <section className={styles.container}>
            <div className={styles.container_center}>
                <h3>Chat Interview GPT</h3>
                <Box className={styles.chat} sx={{ height: '100vh' }}>
                    <FormControl fullWidth sx={{ height: '100%' }}>
                        <TextField
                            value={textChat}
                            onChange={(e) => setTextChat(e.target.value)}
                            variant="outlined"
                            multiline
                            fullWidth
                            inputProps={inputProps}
                            sx={{
                                height: '100%',
                                '& .MuiInputBase-root': {
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'stretch',
                                },
                                '& .MuiOutlinedInput-root': {
                                    height: '100%',
                                },
                            }}
                        ></TextField>
                    </FormControl>
                </Box>
                <div className={styles.container_input}>
                    <TextField
                        value={inputUser}
                        onChange={(e) => setInputUser(e.target.value)}
                        variant="outlined"
                        multiline
                        inputProps={{ cols: 40 }}
                        fullWidth
                        placeholder='Sumarize this interview in bullet points emphasizing in gender and climate change'
                    ></TextField>
                    <div className={styles.icon}> <SendOutlinedIcon /></div>

                </div>
            </div>
        </section>
    )
}

export default ChatInterview