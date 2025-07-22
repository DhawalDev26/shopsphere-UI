// src/components/Advertisement.jsx
import React from "react";
import { Box, Typography } from "@mui/material";
import { ads } from "../data/ads";

const Advertisement = () => {
  const ad = ads[0]; // TODO: make this dynamic later (carousel or rotation)

  return (
    <Box
      sx={{
        height: "300px",
        position: "relative",
        borderRadius: 2,
        overflow: "hidden",
        backgroundImage: `url(${ad.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "flex-end",
        p: 2,
      }}
    >
      <Box
        sx={{
          backgroundColor: "rgba(0,0,0,0.5)",
          color: "#fff",
          p: 1,
          borderRadius: 1,
          maxWidth: "70%",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          {ad.title}
        </Typography>
        <Typography variant="body2">{ad.description}</Typography>
      </Box>
    </Box>
  );
};

export default Advertisement;
