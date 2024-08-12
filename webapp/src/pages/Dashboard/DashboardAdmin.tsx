import React, { useState, useEffect } from "react";
import styles from "./DashboardAdmin.module.scss";
import TableInterview from "../../components/TableInterview";
import { Button, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { callAPI } from "../../services/interview.service";
import { useAuthToken } from "../../hooks/useAuthToken";

function DashboardAdmin() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const accessToken = useAuthToken();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const options = {
          accessToken,
          endpoint: `https://fa-np-tl-interviewai.azurewebsites.net/api/interviews`,
          method: "GET",
        };
        if (accessToken) {
          const response = await callAPI(options);
          console.log("response", response);
          setInterviews(response.data);
          setLoading(false);
          return response;
        }
      } catch (err) {
        console.error("Error getting interviews:", err);
        //setError(err.text)
        setLoading(false);
      }
    };

    fetchInterviews();
  }, []);

  const createNewInterview = () => {
    navigate("/create-interview");
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading data</div>;
  }

  return (
    <div className={styles.container}>
      <h2>Dashboard administrador</h2>
      <div className={styles.summary}>
        <div className={styles.summarygroup}>
          <div></div>
          <Button
            variant="contained"
            color="primary"
            onClick={createNewInterview}
          >
            + New interview
          </Button>
        </div>
        <div>
          <div className={styles.summarycount}>{interviews.length}</div>
          <div className={styles.statusbuttons}>
            <Chip variant="outlined" />
            <Chip variant="outlined" />
          </div>
        </div>
        <TableInterview interviews={interviews} />
      </div>
    </div>
  );
}

export default DashboardAdmin;
