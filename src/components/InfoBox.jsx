

import { Box, Paper, Typography, Chip } from "@mui/material";
import { convertTemperature } from "../utils/temperature";

export default function InfoBox({ info, unit }) {
  if (!info) return null;

  return (
    <Paper
      elevation={4}
      className="weather-card"
      sx={{
        p: { xs: 2, sm: 3, md: 4 },
        borderRadius: 4,
        textAlign: "center",
        background: "linear-gradient(135deg, #dbeafe, #eff6ff)",
        color: "#17324d",
      }}
    >
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        {info.city}, {info.country}
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          my: 2,
        }}
      >
        {info.weatherIcon && (
          <Box
            component="img"
            src={`https://openweathermap.org/img/wn/${info.weatherIcon}@4x.png`}
            alt={info.description || "Weather condition"}
            sx={{ width: { xs: 100, sm: 130 }, height: "auto" }}
          />
        )}

        <Typography
          variant="h2"
          fontWeight="bold"
          sx={{ fontSize: { xs: "3rem", sm: "4rem" } }}
        >
          {convertTemperature(info.temperature, unit)}°{unit}
        </Typography>
      </Box>

      <Typography
        variant="h6"
        sx={{ textTransform: "capitalize", mb: 2 }}
      >
        {info.description}
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Chip
          label={`H: ${convertTemperature(info.maxTemperature, unit)}°${unit}`}
          color="error"
          variant="outlined"
        />

        <Chip
          label={`L: ${convertTemperature(info.minTemperature, unit)}°${unit}`}
          color="primary"
          variant="outlined"
        />
      </Box>
    </Paper>
  );
}

