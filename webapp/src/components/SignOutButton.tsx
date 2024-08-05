import React from "react";
import { useMsal } from "@azure/msal-react";
import LogoutIcon from "@mui/icons-material/Logout";
import { IconButton } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";

const SignOutButton: React.FC = () => {
  const { instance } = useMsal();

  const handleLogout = () => {
    instance.logoutRedirect({
      postLogoutRedirectUri: "http://localhost:3000",
    });
  };

  return (
    <Tooltip title="Sign out">
      <IconButton>
        <LogoutIcon
          sx={{ marginLeft: "10px", color: "secondary" }}
          onClick={handleLogout}
        >
          Sign Out
        </LogoutIcon>
      </IconButton>
    </Tooltip>
  );
};

export default SignOutButton;
