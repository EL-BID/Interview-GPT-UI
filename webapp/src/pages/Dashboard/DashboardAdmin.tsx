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
  const [updateTable, setUpdateTable] = useState(false);
  const accessToken = useAuthToken();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const options = {
          accessToken,
          endpoint: `https://fa-np-tl-interviewai.azurewebsites.net/api/interviews?All=yes`,
          method: "GET",
        };

        if (accessToken || updateTable) {
          const response = await callAPI(options);
          console.log("response", response);
          setInterviews(response);
          setLoading(false);
          setUpdateTable(false);
        }
      } catch (err) {
        console.error("Error getting interviews:", err);
        setUpdateTable(false);
        //setError(err.text)
      }
    };

    fetchInterviews();
  }, [accessToken, updateTable]);

  const createNewInterview = () => {
    navigate("/create-edit-interview");
  };

  if (!accessToken) {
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
          <Button
            variant="contained"
            color="primary"
            onClick={createNewInterview}
          >
            + New interview
          </Button>
        </div>
        <div>
          <div className={styles.summarycount}>
            {interviews ? interviews.length : 0}
          </div>
          <div className={styles.statusbuttons}>
            <Chip label={`Active`} variant="outlined" />
          </div>
        </div>

        {interviews.length > 0 ? (
          <TableInterview
            interviews={interviews}
            setUpdateTable={setUpdateTable}
          />
        ) : (
          <div>Loading interviews...</div>
        )}
      </div>
    </div>
  );
}

export default DashboardAdmin;
