import React from "react";
import styles from "./Login.module.scss";
import { Box, Button } from "@mui/material";
import AnimationComponent from "../../components/AnimationComponent/AnimationComponent";
import { useNavigate } from "react-router-dom";
import {
  AuthenticatedTemplate,
  UnauthenticatedTemplate,
} from "@azure/msal-react";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../../authConfig";
import { useTranslation } from "react-i18next";
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const uuidMatch = location.pathname.match(/([a-f0-9\-]+)$/);
const uuid = uuidMatch && uuidMatch[1];

function LoginMenu() {
  const navigate = useNavigate();
  const { instance } = useMsal();
  const { t } = useTranslation();
  function handleLogin() {
    instance
      .loginPopup(loginRequest)
      .then((response: any) => {
        console.log(response);
        if (uuid) {
          navigate(`/${uuid}/introduction`);
        } else {
          navigate(`/my-dashboard`);
        }
      })
      .catch((e: any) => {
        console.error(e);
      });
  }

  return (
    <div className={styles.container}>
      <div className={styles.container_intro}>
        <h1>Interview GPT</h1>
        <p>
          A TechLab initiative that helps teams collect qualitative data through
          conversational interviews.
        </p>
      </div>
      <div className={styles.container_center}>
        <div className={styles.container_whitepanel} >
        <div className={styles.textWithBlur}>
          <h1>{uuid ? "Welcome" : t("general.admin.login")}</h1>
          <p>{t("general.welcomemessage")}</p>
        </div>
        <Box
          sx={{
            // paddingTop: "12px",
            display: "flex",
            flexDirection: "row",
          }}
        >
          <Button variant="contained" color="primary" onClick={handleLogin} startIcon={<LockOutlinedIcon />} style={{display:"flex" ,margin:"0px"}}>
            {t("general.admin.Authenticat")}
          </Button>
        </Box>
        <AnimationComponent></AnimationComponent>
      </div>
      </div>
    </div>
  );
}

export default LoginMenu;
