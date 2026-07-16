"use client";
import { Box, Typography, Rating } from "@mui/material";

export default function TrustScoreCard({ score = 3.7 }) {
  return (
    <a
      href="https://es.trustpilot.com/review/veltrixfunding.com"
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: "none" }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
          width: "fit-content",
          padding: 2,
          borderRadius: 2,
          backgroundColor: "transparent", // Fondo transparente
          border: "1px solid #07ff72", // Marco solicitado
          cursor: "pointer",
          transition: "0.2s ease",
          "&:hover": {
            backgroundColor: "rgba(7, 255, 114, 0.1)", // ligero tono verde
            transform: "translateY(-2px)",
          },
        }}
      >
        <Typography
          variant="caption"
          sx={{
            fontWeight: 600,
            color: "#07ff72", // opcional: combina con el borde
            fontSize: "0.85rem",
          }}
        >
          TrustScore actual
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#07ff72" }} // Texto en verde
          >
            {score}
          </Typography>

          <Rating
            value={score}
            precision={0.1}
            readOnly
            sx={{
              "& .MuiRating-iconFilled": {
                color: "#07ff72", // Estrellas verdes
              },
              "& .MuiRating-iconEmpty": {
                color: "#3a3a3a",
              },
            }}
          />
        </Box>
      </Box>
    </a>
  );
}
