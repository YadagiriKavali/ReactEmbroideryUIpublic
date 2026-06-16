import React from "react";
import { Box, Typography, Slide } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import InfoIcon from "@mui/icons-material/Info";
import ErrorIcon from "@mui/icons-material/Error";
import { useApp } from "../context/AppContext";

const icons = { success: <CheckCircleIcon sx={{ color: "#2e7d32", fontSize: 20 }} />, info: <InfoIcon sx={{ color: "#1565c0", fontSize: 20 }} />, error: <ErrorIcon sx={{ color: "#c62828", fontSize: 20 }} /> };
const colors = { success: "#e8f5e9", info: "#e3f2fd", error: "#ffebee" };
const borders = { success: "#2e7d32", info: "#1565c0", error: "#c62828" };

const NotificationToast = () => {
  const { notifications } = useApp();
  return (
    <Box sx={{ position: "fixed", top: 80, right: 16, zIndex: 9999, display: "flex", flexDirection: "column", gap: 1 }}>
      {notifications.map(n => (
        <Slide key={n.id} direction="left" in mountOnEnter unmountOnExit>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, bgcolor: colors[n.type] || colors.info, border: `1.5px solid ${borders[n.type] || borders.info}`, borderRadius: 2, px: 2, py: 1.2, boxShadow: "0 4px 16px rgba(0,0,0,0.12)", minWidth: 260, maxWidth: 340 }}>
            {icons[n.type] || icons.info}
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: "#222" }}>{n.message}</Typography>
          </Box>
        </Slide>
      ))}
    </Box>
  );
};

export default NotificationToast;
