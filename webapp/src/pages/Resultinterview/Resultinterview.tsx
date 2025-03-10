import React, { useState } from "react";
import styles from "./Resultinterview.module.scss";
import DrawerWrapper from "../../components/DrawerWrapper/DrawerWrapper";
import { Box, Button, Card, CardActionArea, CardContent, Checkbox, Tab, Table, TableBody, TableCell, TableContainer, TableRow, Tabs, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import LogoutIcon from "@mui/icons-material/Logout";
import HeadTableComponent from "../../components/HeadTableComponent";

function ResultInterview() {

    const [open, setOpen] = useState<boolean>(false);
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const interviewId = searchParams.get("interviewId");
    const [value, setValue] = React.useState(0);
    const [selectedCard, setSelectedCard] = React.useState(0);


    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    interface TabPanelProps {
        children?: React.ReactNode;
        index: number;
        value: number;
    }


    function a11yProps(index: number) {
        return {
            id: `simple-tab-${index}`,
            'aria-controls': `simple-tabpanel-${index}`,
        };
    }

    function CustomTabPanel(props: TabPanelProps) {
        const { children, value, index, ...other } = props;

        return (
            <div
                role="tabpanel"
                hidden={value !== index}
                id={`simple-tabpanel-${index}`}
                aria-labelledby={`simple-tab-${index}`}
                {...other}
            >
                {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
            </div>
        );
    }


    const cards = [
        {
            id: 1,
            title: 'Plants',
            description: 'Plants are essential for all life.',
        },
        {
            id: 2,
            title: 'Animals',
            description: 'Animals are a part of nature.',
        },
        {
            id: 3,
            title: 'Humans',
            description: 'Humans depend on plants and animals for survival.',
        },
    ];

    


    return (
        <>
            <DrawerWrapper open={open} setOpen={setOpen} />
            <div style={{ width: open ? "80%" : "95%" }} className={styles.container}>
                <div className={styles.summary}>
                    <div className={styles.summarygroup}>
                        <div className={styles.summarycount}>

                            <Typography variant="h2" sx={{ mb: "15px" }}>
                                {`Results`}{" "}
                            </Typography>
                            <Typography variant="subtitle1">
                                {`Interview ID: ${interviewId}`}
                            </Typography>
                        </div>

                    </div>
                    <Box sx={{ width: '100%' }}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                                <Tab iconPosition="start" icon={<LogoutIcon />} label="General" {...a11yProps(0)} />
                                <Tab iconPosition="start" icon={<LogoutIcon />} label="Summary" {...a11yProps(1)} />
                                <Tab iconPosition="start" icon={<LogoutIcon />} label="Chat with answers" {...a11yProps(2)} />
                            </Tabs>
                        </Box>
                        <CustomTabPanel value={value} index={0}>
                            <Box
                                sx={{
                                    width: '100%',
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))',
                                    gap: 2,
                                }}
                            >
                                {cards.map((card, index) => (
                                    <Card key={index}>
                                        <CardActionArea
                                            onClick={() => setSelectedCard(index)}
                                            data-active={selectedCard === index ? '' : undefined}
                                            sx={{
                                                height: '100%',
                                                '&[data-active]': {
                                                    backgroundColor: 'action.selected',
                                                    '&:hover': {
                                                        backgroundColor: 'action.selectedHover',
                                                    },
                                                },
                                            }}
                                        >
                                            <CardContent sx={{ height: '100%' }}>
                                                <Typography variant="h5" component="div">
                                                    {"20"}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {"invitations"}
                                                </Typography>
                                            </CardContent>
                                        </CardActionArea>
                                    </Card>
                                ))}
                            </Box>
                            <TableContainer>
                                <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
                                    
                                    <TableBody>
                                        {["HolidayVillage", "HolidayVillage"].map((row: any, index: any) => {
                                           

                                            return (
                                                <TableRow
                                                    key={index}
                                                    hover
                                                    
                                                >
                                                    <TableCell padding="checkbox">
                                                        
                                                    </TableCell>
                                                    <TableCell
                                                        component="th"
                                                        id={index}
                                                        scope="row"
                                                        padding="none"
                                                        
                                                        sx={{ cursor: "pointer" }}
                                                    >
                                                        {row.Title}
                                                    </TableCell>
                                                    <TableCell align="left">{row.Status}</TableCell>
                                                    <TableCell align="left">
                                                       {"hola"}
                                                    </TableCell>
                                                    <TableCell align="left" padding="none" scope="row" style={{ width: "20px" }}>{"cell"}</TableCell>

                                                    <TableCell align="left" style={{ width: "180px" }}
                                                        component="th"
                                                        id={index}
                                                        scope="row"
                                                        padding="none">
                                                        </TableCell>

                                                 
                                                </TableRow>
                                            );
                                        })}
                                       
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CustomTabPanel>
                        <CustomTabPanel value={value} index={1}>
                            Item Two
                        </CustomTabPanel>
                        <CustomTabPanel value={value} index={2}>
                            Item Three
                        </CustomTabPanel>
                    </Box>
                </div>
            </div>

        </>
    )
}
export default ResultInterview; 
