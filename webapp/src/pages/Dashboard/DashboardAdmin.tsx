import React from 'react'

import styles from "./DashboardAdmin.module.scss";
import TableInterview from '../../components/TableInterview';
import { Button, Chip } from '@mui/material';

function DashboardAdmin() {

  const createNewInterview = () => {

  }
  return (
    <div className={styles.container}>
      <div className={styles.summary}>
        <div className={styles.summarygroup}>
        <h2>Dashboard administrador</h2>
        <Button variant="contained" color="primary" onClick={createNewInterview}>
          + New interview
        </Button>
        </div>
        <div >

          <div className={styles.summarycount} >12</div>
          <div className={styles.statusbuttons} >
            <Chip label="4 active" variant="outlined" />
            <Chip label="7 incompleted" variant="outlined" />
          </div>
        </div>
        <TableInterview />
      </div>
    </div>

  )
}

export default DashboardAdmin