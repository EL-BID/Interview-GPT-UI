import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

import { useTranslation } from "react-i18next";

interface FeedbackDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (feedback: string) => void;
}

const FeedbackDialog: React.FC<FeedbackDialogProps> = ({
  open,
  onClose,
  onConfirm,
}) => {
  const { t } = useTranslation();
  const [feedback, setFeedback] = useState<string>("");
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description">
      <DialogTitle id="alert-dialog-title" textAlign="center">
        {t("general.regenerateModalTitle")}
      </DialogTitle>
      <DialogContent>
        <TextField
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          variant="outlined"
          multiline
          minRows={3}
          maxRows={7}
          inputProps={{ cols: 40 }}
          fullWidth></TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary" variant="contained">
          {t("general.cancel")}
        </Button>
        <Button
          onClick={() => {
            onConfirm(feedback);
          }}
          color="secondary"
          variant="outlined"
          autoFocus>
          {t("general.accept")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FeedbackDialog;
